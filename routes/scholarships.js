const express = require("express");
const mongoose = require("mongoose");
const {
  Scholarship,
  EDUCATION_LEVELS,
  SCHOLARSHIP_CATEGORIES
} = require("../models/Scholarship");
const {
  validateFullScholarship,
  validateDeadlinePatch
} = require("../middleware/validateScholarship");

const router = express.Router();

function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: "Invalid scholarship ID format." });
  }
  return next();
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// GET /api/scholarships/meta - returns allowed categories, education levels, and distinct providers
router.get("/meta", async (req, res, next) => {
  try {
    const providers = await Scholarship.distinct("provider");
    providers.sort((a, b) => a.localeCompare(b));
    res.json({
      educationLevels: EDUCATION_LEVELS,
      categories: SCHOLARSHIP_CATEGORIES,
      providers
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/scholarships - search and filter scholarships
router.get("/", async (req, res, next) => {
  try {
    const { search, educationLevel, category, provider, verifiedOnly } = req.query;
    const query = {};

    if (search && String(search).trim()) {
      const regex = new RegExp(escapeRegex(String(search).trim()), "i");
      query.$or = [
        { name: regex },
        { provider: regex },
        { description: regex },
        { eligibilityCriteria: regex }
      ];
    }

    if (educationLevel && educationLevel !== "all") {
      query.educationLevels = educationLevel;
    }

    if (category && category !== "all") {
      query.category = category;
    }

    if (provider && provider !== "all") {
      query.provider = provider;
    }

    if (verifiedOnly === "true") {
      query.isVerified = true;
    }

    const scholarships = await Scholarship.find(query).sort({
      lastDateToApply: 1,
      name: 1
    });

    res.json({
      count: scholarships.length,
      scholarships
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/scholarships/:id - fetch single scholarship
router.get("/:id", validateObjectId, async (req, res, next) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id);
    if (!scholarship) {
      return res.status(404).json({ error: "Scholarship not found." });
    }
    res.json(scholarship);
  } catch (err) {
    next(err);
  }
});

// POST /api/scholarships - add a new scholarship
router.post("/", validateFullScholarship, async (req, res, next) => {
  try {
    const created = await Scholarship.create(req.validatedScholarship);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

// PUT /api/scholarships/:id - update full scholarship information
router.put("/:id", validateObjectId, validateFullScholarship, async (req, res, next) => {
  try {
    const updated = await Scholarship.findByIdAndUpdate(
      req.params.id,
      req.validatedScholarship,
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ error: "Scholarship not found." });
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/scholarships/:id/deadline - update deadlines, official link, and verification status
router.patch("/:id/deadline", validateObjectId, validateDeadlinePatch, async (req, res, next) => {
  try {
    const existing = await Scholarship.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: "Scholarship not found." });
    }

    const mergedStart =
      "applicationStartDate" in req.validatedDeadlineUpdate
        ? req.validatedDeadlineUpdate.applicationStartDate
        : existing.applicationStartDate;
    const mergedEnd =
      "lastDateToApply" in req.validatedDeadlineUpdate
        ? req.validatedDeadlineUpdate.lastDateToApply
        : existing.lastDateToApply;

    if (mergedStart && mergedEnd && mergedEnd < mergedStart) {
      return res.status(400).json({
        error: "Validation failed",
        details: ["Last Date to Apply cannot be earlier than Application Start Date."]
      });
    }

    Object.assign(existing, req.validatedDeadlineUpdate);
    await existing.save();
    res.json(existing);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/scholarships/:id - delete a scholarship
router.delete("/:id", validateObjectId, async (req, res, next) => {
  try {
    const deleted = await Scholarship.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Scholarship not found." });
    }
    res.json({ message: "Scholarship deleted successfully.", id: deleted._id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
