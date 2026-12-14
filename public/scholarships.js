const FAV_STORAGE_KEY = "compasspath_fav_scholarships";

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

function formatDate(isoString) {
  if (!isoString) return "Not announced / Verify portal";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Not announced";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function getDeadlineState(scholarship) {
  if (!scholarship.lastDateToApply) {
    return { code: "pending", label: "Dates Pending", css: "deadline-pending" };
  }
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const last = new Date(scholarship.lastDateToApply);
  const lastDay = new Date(last.getFullYear(), last.getMonth(), last.getDate());
  const diffDays = Math.ceil((lastDay - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { code: "expired", label: "Deadline Passed", css: "deadline-expired" };
  }
  if (diffDays <= 14) {
    return {
      code: "closing-soon",
      label: diffDays === 0 ? "Closes Today!" : `Closes in ${diffDays}d`,
      css: "deadline-soon"
    };
  }
  return { code: "open", label: `Open · ${diffDays}d left`, css: "deadline-open" };
}

function loadFavourites() {
  try {
    const raw = localStorage.getItem(FAV_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveFavourites(favSet) {
  try {
    localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(Array.from(favSet)));
  } catch {
    // Ignore storage quota errors
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  navToggle?.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  const searchInput = document.getElementById("scholarshipSearch");
  const levelFilter = document.getElementById("levelFilter");
  const categoryFilter = document.getElementById("categoryFilter");
  const providerFilter = document.getElementById("providerFilter");
  const clearFiltersBtn = document.getElementById("clearFiltersBtn");
  const toggleAllBtn = document.getElementById("toggleAllBtn");
  const toggleFavBtn = document.getElementById("toggleFavBtn");
  const favCountEl = document.getElementById("favCount");
  const countEl = document.getElementById("scholarshipCount");
  const gridEl = document.getElementById("scholarshipGrid");

  const deadlineSummaryText = document.getElementById("deadlineSummaryText");
  const deadlineAlertBadges = document.getElementById("deadlineAlertBadges");

  const modal = document.getElementById("scholarshipModal");
  const modalBody = document.getElementById("scholarshipModalBody");
  const modalClose = document.getElementById("scholarshipModalClose");
  const modalBackdrop = document.getElementById("scholarshipModalBackdrop");

  let allScholarships = [];
  let showFavouritesOnly = false;
  let favourites = loadFavourites();
  let lastFocused = null;

  function updateFavCounter() {
    const validIds = new Set(allScholarships.map((s) => s._id));
    let activeCount = 0;
    favourites.forEach((id) => {
      if (validIds.has(id)) activeCount += 1;
    });
    favCountEl.textContent = String(activeCount);
  }

  function renderDeadlineBanner(items) {
    const closingSoon = [];
    const openActive = [];
    let unverifiedCount = 0;

    items.forEach((sch) => {
      if (!sch.isVerified) unverifiedCount += 1;
      const state = getDeadlineState(sch);
      if (state.code === "closing-soon") closingSoon.push(sch);
      if (state.code === "open") openActive.push(sch);
    });

    if (closingSoon.length > 0) {
      deadlineSummaryText.textContent = `${closingSoon.length} scholarship(s) closing within 14 days! ${openActive.length} active open cycle(s), ${unverifiedCount} pending admin date verification.`;
    } else if (openActive.length > 0) {
      deadlineSummaryText.textContent = `${openActive.length} scholarship(s) currently open with announced deadlines. ${unverifiedCount} record(s) await current-year admin date verification.`;
    } else {
      deadlineSummaryText.textContent = `${unverifiedCount} scholarship record(s) have core official eligibility & benefits loaded, with current academic-year dates awaiting admin confirmation.`;
    }

    const alerts = closingSoon.slice(0, 3);
    deadlineAlertBadges.innerHTML = alerts
      .map(
        (sch) =>
          `<button type="button" class="deadline-pill-alert" data-view-id="${escapeHtml(sch._id)}">${escapeHtml(sch.name)} (${escapeHtml(getDeadlineState(sch).label)})</button>`
      )
      .join("");
  }

  function getFilteredItems() {
    const q = searchInput.value.trim().toLowerCase();
    const level = levelFilter.value;
    const category = categoryFilter.value;
    const provider = providerFilter.value;

    return allScholarships.filter((sch) => {
      if (showFavouritesOnly && !favourites.has(sch._id)) return false;
      if (level !== "all" && !sch.educationLevels.includes(level)) return false;
      if (category !== "all" && sch.category !== category) return false;
      if (provider !== "all" && sch.provider !== provider) return false;
      if (q) {
        const hay = [sch.name, sch.provider, sch.description, sch.eligibilityCriteria, sch.category]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCards() {
    const items = getFilteredItems();
    const total = allScholarships.length;
    countEl.textContent = showFavouritesOnly
      ? `Showing ${items.length} saved favourite scholarship(s)`
      : `Showing ${items.length} of ${total} scholarships`;

    if (items.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state">
          <h3>No matching scholarships found</h3>
          <p>${
            showFavouritesOnly
              ? "You haven't saved any favourite scholarships matching these filters yet."
              : "Try adjusting your search or resetting the category, level, and provider filters."
          }</p>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = items
      .map((sch) => {
        const isFav = favourites.has(sch._id);
        const deadline = getDeadlineState(sch);
        const verificationBadge = sch.isVerified
          ? `<span class="status-badge badge-verified">Verified</span>`
          : `<span class="status-badge badge-unverified">Pending Date / Admin Review</span>`;

        return `
        <article class="scholarship-card">
          <div class="sch-card-top">
            <span class="career-badge">${escapeHtml(sch.category)}</span>
            <span class="deadline-chip ${deadline.css}">${escapeHtml(deadline.label)}</span>
          </div>

          <h3>${escapeHtml(sch.name)}</h3>
          <p class="sch-provider">${escapeHtml(sch.provider)}</p>
          <p class="sch-desc">${escapeHtml(sch.description)}</p>

          <div class="tag-row">
            ${sch.educationLevels
              .map((lvl) => `<span class="skill-tag">${escapeHtml(lvl)}</span>`)
              .join("")}
            ${verificationBadge}
          </div>

          <div class="sch-meta">
            <div><strong>Amount:</strong> ${escapeHtml(sch.amount)}</div>
            <div><strong>Start Date:</strong> ${escapeHtml(formatDate(sch.applicationStartDate))}</div>
            <div><strong>Last Date:</strong> ${escapeHtml(formatDate(sch.lastDateToApply))}</div>
          </div>

          <div class="sch-card-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-view-id="${escapeHtml(sch._id)}">
              Details &amp; Documents
            </button>
            <button type="button" class="btn-fav ${isFav ? "saved" : ""}" data-fav-id="${escapeHtml(sch._id)}" aria-pressed="${isFav}">
              ${isFav ? "★ Saved" : "☆ Save"}
            </button>
            <a href="${escapeHtml(sch.officialWebsite)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm apply-btn">
              Apply Now ↗
            </a>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function openScholarshipModal(id) {
    const sch = allScholarships.find((item) => item._id === id);
    if (!sch) return;

    lastFocused = document.activeElement;
    const deadline = getDeadlineState(sch);
    const isFav = favourites.has(sch._id);

    modalBody.innerHTML = `
      <div class="sch-card-top" style="margin-bottom: 0.6rem;">
        <span class="career-badge">${escapeHtml(sch.category)}</span>
        <span class="deadline-chip ${deadline.css}">${escapeHtml(deadline.label)}</span>
        ${
          sch.isVerified
            ? `<span class="status-badge badge-verified">Verified</span>`
            : `<span class="status-badge badge-unverified">Pending Date / Admin Review</span>`
        }
      </div>

      <h2 id="scholarshipModalTitle" style="margin: 0.3rem 0 0.25rem;">${escapeHtml(sch.name)}</h2>
      <p style="margin: 0 0 1rem; color: var(--ink-muted); font-weight: 600;">${escapeHtml(sch.provider)}</p>
      <p>${escapeHtml(sch.description)}</p>

      ${
        !sch.isVerified
          ? `<div class="unverified-notice">
              <strong>Verification Notice:</strong> ${escapeHtml(
                sch.verificationNotes ||
                  "Core guidelines are sourced from official portals, while current-year deadlines or regional specifics await administrator verification."
              )}
            </div>`
          : ""
      }

      <div class="modal-info-grid">
        <div>
          <strong>Education Levels</strong>
          <p>${escapeHtml(sch.educationLevels.join(", "))}</p>
        </div>
        <div>
          <strong>Scholarship Amount</strong>
          <p>${escapeHtml(sch.amount)}</p>
        </div>
        <div>
          <strong>Application Start Date</strong>
          <p>${escapeHtml(formatDate(sch.applicationStartDate))}</p>
        </div>
        <div>
          <strong>Last Date to Apply</strong>
          <p>${escapeHtml(formatDate(sch.lastDateToApply))}</p>
        </div>
      </div>

      ${
        sch.deadlineNote
          ? `<p class="deadline-note-box"><strong>Timeline Note:</strong> ${escapeHtml(sch.deadlineNote)}</p>`
          : ""
      }

      <h3>Eligibility Criteria</h3>
      <p>${escapeHtml(sch.eligibilityCriteria)}</p>

      <h3>Required Documents</h3>
      <ul class="doc-checklist">
        ${sch.requiredDocuments.map((doc) => `<li>${escapeHtml(doc)}</li>`).join("")}
      </ul>

      <h3>Official Contact Information</h3>
      <p>${escapeHtml(sch.contactInfo)}</p>

      <div class="modal-actions" style="margin-top: 1.4rem;">
        <a href="${escapeHtml(sch.officialWebsite)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          Apply Now on Official Website ↗
        </a>
        <button type="button" class="btn btn-secondary" data-fav-id="${escapeHtml(sch._id)}" id="modalFavBtn">
          ${isFav ? "★ Remove Favourite" : "☆ Save to Favourites"}
        </button>
      </div>
    `;

    modal.classList.remove("hidden");
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.add("hidden");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  async function loadScholarshipsAndMeta() {
    try {
      const [metaRes, listRes] = await Promise.all([
        fetch("/api/scholarships/meta"),
        fetch("/api/scholarships")
      ]);

      if (!metaRes.ok || !listRes.ok) {
        throw new Error("Failed to load scholarship records from server.");
      }

      const meta = await metaRes.json();
      const data = await listRes.json();

      allScholarships = data.scholarships || [];

      categoryFilter.innerHTML =
        `<option value="all">All Categories</option>` +
        (meta.categories || [])
          .map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`)
          .join("");

      providerFilter.innerHTML =
        `<option value="all">All Providers</option>` +
        (meta.providers || [])
          .map((prov) => `<option value="${escapeHtml(prov)}">${escapeHtml(prov)}</option>`)
          .join("");

      updateFavCounter();
      renderDeadlineBanner(allScholarships);
      renderCards();
    } catch (err) {
      countEl.textContent = "Unable to load scholarships.";
      deadlineSummaryText.textContent = "Server connection error while loading scholarships.";
      gridEl.innerHTML = `
        <div class="empty-state">
          <h3>Could not connect to Scholarship API</h3>
          <p>${escapeHtml(err.message)}</p>
        </div>
      `;
    }
  }

  document.addEventListener("click", (event) => {
    const viewBtn = event.target.closest("[data-view-id]");
    if (viewBtn) {
      openScholarshipModal(viewBtn.dataset.viewId);
      return;
    }

    const favBtn = event.target.closest("[data-fav-id]");
    if (favBtn) {
      const id = favBtn.dataset.favId;
      if (favourites.has(id)) {
        favourites.delete(id);
      } else {
        favourites.add(id);
      }
      saveFavourites(favourites);
      updateFavCounter();
      renderCards();

      if (favBtn.id === "modalFavBtn") {
        favBtn.textContent = favourites.has(id)
          ? "★ Remove Favourite"
          : "☆ Save to Favourites";
      }
    }
  });

  [searchInput, levelFilter, categoryFilter, providerFilter].forEach((el) => {
    el?.addEventListener("input", renderCards);
    el?.addEventListener("change", renderCards);
  });

  clearFiltersBtn?.addEventListener("click", () => {
    searchInput.value = "";
    levelFilter.value = "all";
    categoryFilter.value = "all";
    providerFilter.value = "all";
    showFavouritesOnly = false;
    toggleAllBtn.classList.add("active");
    toggleFavBtn.classList.remove("active");
    renderCards();
  });

  toggleAllBtn?.addEventListener("click", () => {
    showFavouritesOnly = false;
    toggleAllBtn.classList.add("active");
    toggleFavBtn.classList.remove("active");
    renderCards();
  });

  toggleFavBtn?.addEventListener("click", () => {
    showFavouritesOnly = true;
    toggleFavBtn.classList.add("active");
    toggleAllBtn.classList.remove("active");
    renderCards();
  });

  modalClose?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  loadScholarshipsAndMeta();
});
