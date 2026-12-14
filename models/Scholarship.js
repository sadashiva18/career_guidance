const mongoose = require("mongoose");

const EDUCATION_LEVELS = ["10th", "12th", "Undergraduate", "Postgraduate"];

const SCHOLARSHIP_CATEGORIES = [
  "Merit-Based",
  "Means / Income-Based",
  "SC / ST / OBC Welfare",
  "Minority Welfare",
  "Women in STEM",
  "Specially-Abled",
  "Corporate CSR",
  "State Government",
  "General / Portal"
];

const scholarshipSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 200
    },
    provider: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 200
    },
    category: {
      type: String,
      required: true,
      enum: SCHOLARSHIP_CATEGORIES
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10
    },
    eligibilityCriteria: {
      type: String,
      required: true,
      trim: true,
      minlength: 10
    },
    educationLevels: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) =>
          Array.isArray(arr) &&
          arr.length > 0 &&
          arr.every((lvl) => EDUCATION_LEVELS.includes(lvl)),
        message: "Select at least one valid education level."
      }
    },
    requiredDocuments: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) =>
          Array.isArray(arr) &&
          arr.length > 0 &&
          arr.every((doc) => typeof doc === "string" && doc.trim().length > 0),
        message: "Provide at least one required document."
      }
    },
    amount: {
      type: String,
      required: true,
      trim: true,
      minlength: 2
    },
    applicationStartDate: {
      type: Date,
      default: null
    },
    lastDateToApply: {
      type: Date,
      default: null
    },
    deadlineNote: {
      type: String,
      trim: true,
      default: ""
    },
    officialWebsite: {
      type: String,
      required: true,
      trim: true
    },
    contactInfo: {
      type: String,
      required: true,
      trim: true,
      minlength: 3
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    verificationNotes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

scholarshipSchema.index({ name: "text", provider: "text", description: "text" });

const Scholarship = mongoose.model("Scholarship", scholarshipSchema);

module.exports = {
  Scholarship,
  EDUCATION_LEVELS,
  SCHOLARSHIP_CATEGORIES
};
