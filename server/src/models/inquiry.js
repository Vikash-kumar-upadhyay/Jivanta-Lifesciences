const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    // ==========================================
    // INQUIRY / RFQ NUMBER
    // ==========================================

    inquiryNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // ==========================================
    // BUYER INFORMATION
    // ==========================================

    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    contactPerson: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    country: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      trim: true,
    },

    // ==========================================
    // PRODUCT REQUIREMENT
    // ==========================================

    productName: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      trim: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    unit: {
      type: String,
      trim: true,
    },

    dosageForm: {
      type: String,
      trim: true,
    },

    packaging: {
      type: String,
      trim: true,
    },

    // ==========================================
    // BUYER REQUIREMENT / MESSAGE
    // ==========================================

    requirement: {
      type: String,
      required: true,
      trim: true,
    },

    // ==========================================
    // INQUIRY SOURCE
    // ==========================================

    source: {
      type: String,
      enum: [
        "website",
        "email",
        "indiamart",
        "trade-fair",
        "referral",
        "direct",
        "other",
      ],
      default: "website",
    },

    // ==========================================
    // INQUIRY STATUS
    // ==========================================

    status: {
      type: String,
      enum: [
        "new",
        "in-progress",
        "quoted",
        "won",
        "lost",
        "closed",
      ],
      default: "new",
    },

    // ==========================================
    // EXPECTED DELIVERY
    // ==========================================

    expectedDelivery: {
      type: Date,
      default: null,
    },

    // ==========================================
    // INQUIRY DATE
    // ==========================================

    inquiryDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Inquiry",
  inquirySchema
);