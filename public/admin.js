function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

function toInputDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

function formatReadableDate(isoString) {
  if (!isoString) return "Pending";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Pending";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function isClosingWithin14Days(isoString) {
  if (!isoString) return false;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(isoString);
  const targetDay = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  const diff = Math.ceil((targetDay - today) / (1000 * 60 * 60 * 24));
  return diff >= 0 && diff <= 14;
}

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  navToggle?.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  const tableBody = document.getElementById("adminTableBody");
  const adminSearch = document.getElementById("adminSearch");
  const adminStatusFilter = document.getElementById("adminStatusFilter");
  const adminAlert = document.getElementById("adminAlert");

  const statTotal = document.getElementById("statTotal");
  const statVerified = document.getElementById("statVerified");
  const statUnverified = document.getElementById("statUnverified");
  const statClosingSoon = document.getElementById("statClosingSoon");

  // Full Form Modal Elements
  const formModal = document.getElementById("formModal");
  const formModalTitle = document.getElementById("formModalTitle");
  const formModalClose = document.getElementById("formModalClose");
  const formModalBackdrop = document.getElementById("formModalBackdrop");
  const cancelFormBtn = document.getElementById("cancelFormBtn");
  const openAddModalBtn = document.getElementById("openAddModalBtn");
  const scholarshipForm = document.getElementById("scholarshipForm");
  const formErrors = document.getElementById("formErrors");

  // Quick Deadline Modal Elements
  const deadlineModal = document.getElementById("deadlineModal");
  const deadlineModalClose = document.getElementById("deadlineModalClose");
  const deadlineModalBackdrop = document.getElementById("deadlineModalBackdrop");
  const cancelDeadlineBtn = document.getElementById("cancelDeadlineBtn");
  const deadlineForm = document.getElementById("deadlineForm");
  const deadlineErrors = document.getElementById("deadlineErrors");

  let scholarships = [];

  function showAlert(message, type = "success") {
    adminAlert.textContent = message;
    adminAlert.className = `toast ${type === "error" ? "toast-error" : "toast-success"}`;
    adminAlert.classList.remove("hidden");
    setTimeout(() => {
      adminAlert.classList.add("hidden");
    }, 5000);
  }

  function updateStats() {
    statTotal.textContent = String(scholarships.length);
    const verified = scholarships.filter((s) => s.isVerified).length;
    statVerified.textContent = String(verified);
    statUnverified.textContent = String(scholarships.length - verified);
    statClosingSoon.textContent = String(
      scholarships.filter((s) => isClosingWithin14Days(s.lastDateToApply)).length
    );
  }

  function renderTable() {
    const q = adminSearch.value.trim().toLowerCase();
    const statusFilter = adminStatusFilter.value;

    const filtered = scholarships.filter((sch) => {
      if (statusFilter === "verified" && !sch.isVerified) return false;
      if (statusFilter === "unverified" && sch.isVerified) return false;
      if (q) {
        const hay = `${sch.name} ${sch.provider} ${sch.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" class="table-empty">No scholarships match your filter criteria.</td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered
      .map((sch) => {
        const statusBadge = sch.isVerified
          ? `<span class="status-badge badge-verified">Verified</span>`
          : `<span class="status-badge badge-unverified">Pending Review</span>`;

        return `
        <tr>
          <td>
            <strong>${escapeHtml(sch.name)}</strong>
            <div class="table-sub">${escapeHtml(sch.provider)}</div>
          </td>
          <td>
            <div>${escapeHtml(sch.category)}</div>
            <div class="table-sub">${escapeHtml(sch.educationLevels.join(", "))}</div>
          </td>
          <td><span class="table-amount">${escapeHtml(sch.amount)}</span></td>
          <td>
            <div><strong>Start:</strong> ${escapeHtml(formatReadableDate(sch.applicationStartDate))}</div>
            <div><strong>Last:</strong> ${escapeHtml(formatReadableDate(sch.lastDateToApply))}</div>
            <a href="${escapeHtml(sch.officialWebsite)}" target="_blank" rel="noopener noreferrer" class="table-link">Official Site ↗</a>
          </td>
          <td>${statusBadge}</td>
          <td>
            <div class="table-actions">
              <button type="button" class="btn-mini" data-action="edit" data-id="${escapeHtml(sch._id)}">Edit</button>
              <button type="button" class="btn-mini btn-mini-accent" data-action="deadline" data-id="${escapeHtml(sch._id)}">Deadline / Link</button>
              <button type="button" class="btn-mini btn-mini-danger" data-action="delete" data-id="${escapeHtml(sch._id)}">Delete</button>
            </div>
          </td>
        </tr>
      `;
      })
      .join("");
  }

  async function fetchScholarships() {
    try {
      const res = await fetch("/api/scholarships");
      if (!res.ok) throw new Error("Failed to fetch scholarships.");
      const data = await res.json();
      scholarships = data.scholarships || [];
      updateStats();
      renderTable();
    } catch (err) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" class="table-empty">Error loading records: ${escapeHtml(err.message)}</td>
        </tr>
      `;
    }
  }

  function resetFormModal() {
    scholarshipForm.reset();
    document.getElementById("editingId").value = "";
    formErrors.classList.add("hidden");
    formErrors.innerHTML = "";
    document.querySelectorAll('#schLevelsGroup input[type="checkbox"]').forEach((cb) => {
      cb.checked = false;
    });
  }

  function openAddModal() {
    resetFormModal();
    formModalTitle.textContent = "Add New Scholarship";
    document.getElementById("saveScholarshipBtn").textContent = "Create Scholarship";
    formModal.classList.remove("hidden");
    document.getElementById("schName").focus();
  }

  function openEditModal(id) {
    const sch = scholarships.find((s) => s._id === id);
    if (!sch) return;
    resetFormModal();

    formModalTitle.textContent = "Edit Scholarship";
    document.getElementById("saveScholarshipBtn").textContent = "Update Scholarship";
    document.getElementById("editingId").value = sch._id;
    document.getElementById("schName").value = sch.name;
    document.getElementById("schProvider").value = sch.provider;
    document.getElementById("schCategory").value = sch.category;
    document.getElementById("schAmount").value = sch.amount;
    document.getElementById("schDescription").value = sch.description;
    document.getElementById("schEligibility").value = sch.eligibilityCriteria;
    document.getElementById("schDocuments").value = (sch.requiredDocuments || []).join("\n");
    document.getElementById("schStartDate").value = toInputDate(sch.applicationStartDate);
    document.getElementById("schLastDate").value = toInputDate(sch.lastDateToApply);
    document.getElementById("schDeadlineNote").value = sch.deadlineNote || "";
    document.getElementById("schWebsite").value = sch.officialWebsite;
    document.getElementById("schContact").value = sch.contactInfo;
    document.getElementById("schVerified").checked = Boolean(sch.isVerified);
    document.getElementById("schVerificationNotes").value = sch.verificationNotes || "";

    document.querySelectorAll('#schLevelsGroup input[type="checkbox"]').forEach((cb) => {
      cb.checked = (sch.educationLevels || []).includes(cb.value);
    });

    formModal.classList.remove("hidden");
    document.getElementById("schName").focus();
  }

  function openDeadlineModal(id) {
    const sch = scholarships.find((s) => s._id === id);
    if (!sch) return;
    deadlineErrors.classList.add("hidden");
    deadlineErrors.innerHTML = "";
    document.getElementById("deadlineEditId").value = sch._id;
    document.getElementById("deadlineTargetName").textContent = sch.name;
    document.getElementById("quickStartDate").value = toInputDate(sch.applicationStartDate);
    document.getElementById("quickLastDate").value = toInputDate(sch.lastDateToApply);
    document.getElementById("quickWebsite").value = sch.officialWebsite;
    document.getElementById("quickDeadlineNote").value = sch.deadlineNote || "";
    document.getElementById("quickVerified").checked = Boolean(sch.isVerified);
    deadlineModal.classList.remove("hidden");
    document.getElementById("quickStartDate").focus();
  }

  function closeAllModals() {
    formModal.classList.add("hidden");
    deadlineModal.classList.add("hidden");
  }

  function showFormErrorList(targetEl, errors) {
    targetEl.innerHTML = `<strong>Please fix the following:</strong><ul>${errors
      .map((e) => `<li>${escapeHtml(e)}</li>`)
      .join("")}</ul>`;
    targetEl.classList.remove("hidden");
  }

  scholarshipForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    formErrors.classList.add("hidden");

    const editingId = document.getElementById("editingId").value;
    const levels = Array.from(
      document.querySelectorAll('#schLevelsGroup input[type="checkbox"]:checked')
    ).map((cb) => cb.value);

    const docs = document
      .getElementById("schDocuments")
      .value.split(/\r?\n|,/)
      .map((d) => d.trim())
      .filter(Boolean);

    const payload = {
      name: document.getElementById("schName").value.trim(),
      provider: document.getElementById("schProvider").value.trim(),
      category: document.getElementById("schCategory").value,
      amount: document.getElementById("schAmount").value.trim(),
      educationLevels: levels,
      description: document.getElementById("schDescription").value.trim(),
      eligibilityCriteria: document.getElementById("schEligibility").value.trim(),
      requiredDocuments: docs,
      applicationStartDate: document.getElementById("schStartDate").value || null,
      lastDateToApply: document.getElementById("schLastDate").value || null,
      deadlineNote: document.getElementById("schDeadlineNote").value.trim(),
      officialWebsite: document.getElementById("schWebsite").value.trim(),
      contactInfo: document.getElementById("schContact").value.trim(),
      isVerified: document.getElementById("schVerified").checked,
      verificationNotes: document.getElementById("schVerificationNotes").value.trim()
    };

    try {
      const url = editingId ? `/api/scholarships/${editingId}` : "/api/scholarships";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        const list = data.details || [data.error || "Failed to save scholarship."];
        showFormErrorList(formErrors, list);
        return;
      }

      closeAllModals();
      await fetchScholarships();
      showAlert(
        editingId
          ? `Updated "${data.name}" successfully.`
          : `Added "${data.name}" successfully.`
      );
    } catch (err) {
      showFormErrorList(formErrors, [err.message]);
    }
  });

  deadlineForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    deadlineErrors.classList.add("hidden");

    const id = document.getElementById("deadlineEditId").value;
    const payload = {
      applicationStartDate: document.getElementById("quickStartDate").value || null,
      lastDateToApply: document.getElementById("quickLastDate").value || null,
      officialWebsite: document.getElementById("quickWebsite").value.trim(),
      deadlineNote: document.getElementById("quickDeadlineNote").value.trim(),
      isVerified: document.getElementById("quickVerified").checked
    };

    try {
      const res = await fetch(`/api/scholarships/${id}/deadline`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        const list = data.details || [data.error || "Failed to update deadline."];
        showFormErrorList(deadlineErrors, list);
        return;
      }

      closeAllModals();
      await fetchScholarships();
      showAlert(`Updated deadline & link for "${data.name}".`);
    } catch (err) {
      showFormErrorList(deadlineErrors, [err.message]);
    }
  });

  tableBody.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;

    if (action === "edit") {
      openEditModal(id);
    } else if (action === "deadline") {
      openDeadlineModal(id);
    } else if (action === "delete") {
      const sch = scholarships.find((s) => s._id === id);
      const label = sch ? sch.name : "this scholarship";
      if (!window.confirm(`Delete "${label}" permanently from MongoDB?`)) {
        return;
      }
      try {
        const res = await fetch(`/api/scholarships/${id}`, { method: "DELETE" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Delete failed.");
        await fetchScholarships();
        showAlert(`Deleted "${label}".`);
      } catch (err) {
        showAlert(err.message, "error");
      }
    }
  });

  openAddModalBtn?.addEventListener("click", openAddModal);
  [formModalClose, formModalBackdrop, cancelFormBtn].forEach((el) =>
    el?.addEventListener("click", closeAllModals)
  );
  [deadlineModalClose, deadlineModalBackdrop, cancelDeadlineBtn].forEach((el) =>
    el?.addEventListener("click", closeAllModals)
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllModals();
  });

  adminSearch?.addEventListener("input", renderTable);
  adminStatusFilter?.addEventListener("change", renderTable);

  fetchScholarships();
});
