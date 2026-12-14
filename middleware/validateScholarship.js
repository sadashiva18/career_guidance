const { EDUCATION_LEVELS, SCHOLARSHIP_CATEGORIES } = require("../models/Scholarship");

function isValidHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function parseOptionalDate(value, fieldLabel, errors) {
  if (value === undefined || value === null || String(value).trim() === "") {
    return null;
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    errors.push(`${fieldLabel} must be a valid date.`);
    return null;
  }
  return parsed;
}

function normalizeStringList(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function validateFullScholarship(req, res, next) {
  const body = req.body || {};
  const errors = [];

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const provider = typeof body.provider === "string" ? body.provider.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";
  const eligibilityCriteria =
    typeof body.eligibilityCriteria === "string" ? body.eligibilityCriteria.trim() : "";
  const amount = typeof body.amount === "string" ? body.amount.trim() : "";
  const officialWebsite =
    typeof body.officialWebsite === "string" ? body.officialWebsite.trim() : "";
  const contactInfo = typeof body.contactInfo === "string" ? body.contactInfo.trim() : "";
  const deadlineNote = typeof body.deadlineNote === "string" ? body.deadlineNote.trim() : "";
  const verificationNotes =
    typeof body.verificationNotes === "string" ? body.verificationNotes.trim() : "";

  if (name.length < 3 || name.length > 200) {
    errors.push("Scholarship Name must be between 3 and 200 characters.");
  }
  if (provider.length < 2 || provider.length > 200) {
    errors.push("Scholarship Provider must be between 2 and 200 characters.");
  }
  if (!SCHOLARSHIP_CATEGORIES.includes(category)) {
    errors.push(`Category must be one of: ${SCHOLARSHIP_CATEGORIES.join(", ")}.`);
  }
  if (description.length < 10) {
    errors.push("Scholarship Description must be at least 10 characters.");
  }
  if (eligibilityCriteria.length < 10) {
    errors.push("Eligibility Criteria must be at least 10 characters.");
  }
  if (amount.length < 2) {
    errors.push("Scholarship Amount is required.");
  }
  if (!isValidHttpUrl(officialWebsite)) {
    errors.push("Official Application Website must be a valid http:// or https:// URL.");
  }
  if (contactInfo.length < 3) {
    errors.push("Contact Information is required (at least 3 characters).");
  }

  const educationLevels = normalizeStringList(body.educationLevels).filter((lvl) =>
    EDUCATION_LEVELS.includes(lvl)
  );
  if (educationLevels.length === 0) {
    errors.push(`Select at least one valid education level (${EDUCATION_LEVELS.join(", ")}).`);
  }

  const requiredDocuments = normalizeStringList(body.requiredDocuments);
  if (requiredDocuments.length === 0) {
    errors.push("Provide at least one required document.");
  }

  const applicationStartDate = parseOptionalDate(
    body.applicationStartDate,
    "Application Start Date",
    errors
  );
  const lastDateToApply = parseOptionalDate(body.lastDateToApply, "Last Date to Apply", errors);

  if (applicationStartDate && lastDateToApply && lastDateToApply < applicationStartDate) {
    errors.push("Last Date to Apply cannot be earlier than Application Start Date.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: "Validation failed", details: errors });
  }

  req.validatedScholarship = {
    name,
    provider,
    category,
    description,
    eligibilityCriteria,
    educationLevels: Array.from(new Set(educationLevels)),
    requiredDocuments,
    amount,
    applicationStartDate,
    lastDateToApply,
    deadlineNote,
    officialWebsite,
    contactInfo,
    isVerified: Boolean(body.isVerified),
    verificationNotes
  };

  return next();
}

function validateDeadlinePatch(req, res, next) {
  const body = req.body || {};
  const errors = [];
  const update = {};

  if ("applicationStartDate" in body) {
    update.applicationStartDate = parseOptionalDate(
      body.applicationStartDate,
      "Application Start Date",
      errors
    );
  }
  if ("lastDateToApply" in body) {
    update.lastDateToApply = parseOptionalDate(
      body.lastDateToApply,
      "Last Date to Apply",
      errors
    );
  }

  if (
    update.applicationStartDate &&
    update.lastDateToApply &&
    update.lastDateToApply < update.applicationStartDate
  ) {
    errors.push("Last Date to Apply cannot be earlier than Application Start Date.");
  }

  if ("deadlineNote" in body) {
    update.deadlineNote = typeof body.deadlineNote === "string" ? body.deadlineNote.trim() : "";
  }

  if ("officialWebsite" in body) {
    const url = typeof body.officialWebsite === "string" ? body.officialWebsite.trim() : "";
    if (!isValidHttpUrl(url)) {
      errors.push("Official Application Website must be a valid http:// or https:// URL.");
    } else {
      update.officialWebsite = url;
    }
  }

  if ("isVerified" in body) {
    update.isVerified = Boolean(body.isVerified);
  }

  if ("verificationNotes" in body) {
    update.verificationNotes =
      typeof body.verificationNotes === "string" ? body.verificationNotes.trim() : "";
  }

  if (Object.keys(update).length === 0) {
    errors.push("No valid fields provided for update.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: "Validation failed", details: errors });
  }

  req.validatedDeadlineUpdate = update;
  return next();
}

module.exports = {
  validateFullScholarship,
  validateDeadlinePatch
};
