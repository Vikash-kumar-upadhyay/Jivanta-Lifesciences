const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    buyerId: {
      type: String,
      unique: true,
      index: true,
      trim: true,
    },

    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: 150,
    },

    country: {
      type: String,
      required: [true, "Country is required"],
      trim: true,
      maxlength: 100,
    },

    city: {
      type: String,
      trim: true,
      maxlength: 100,
    },

    address: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    contactPerson: {
      type: String,
      required: [true, "Contact person is required"],
      trim: true,
      maxlength: 100,
    },

    designation: {
      type: String,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      maxlength: 150,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address",
      ],
    },

    phone: {
      type: String,
      trim: true,
      maxlength: 30,
    },

    whatsapp: {
      type: String,
      trim: true,
      maxlength: 30,
    },

    website: {
      type: String,
      trim: true,
      maxlength: 200,
    },

    businessType: {
      type: String,
      enum: [
        "Distributor",
        "Importer",
        "Wholesaler",
        "Pharmacy",
        "Hospital",
        "Manufacturer",
        "Government",
        "Trading Company",
        "Other",
      ],
      default: "Distributor",
    },

    productsInterested: {
      type: [String],
      default: [],
    },

    paymentTerms: {
      type: String,
      trim: true,
      maxlength: 150,
    },

    preferredCurrency: {
      type: String,
      trim: true,
      default: "USD",
      maxlength: 10,
    },

    incoterm: {
      type: String,
      trim: true,
      maxlength: 20,
    },

    preferredPort: {
      type: String,
      trim: true,
      maxlength: 150,
    },

    taxVatNumber: {
      type: String,
      trim: true,
      maxlength: 100,
    },

    importLicenseNumber: {
      type: String,
      trim: true,
      maxlength: 100,
    },

    status: {
      type: String,
      enum: ["Active", "Inactive", "Prospect", "Blocked"],
      default: "Prospect",
      index: true,
    },

    source: {
      type: String,
      enum: [
        "Website",
        "IndiaMART",
        "Trade Fair",
        "Referral",
        "Email",
        "LinkedIn",
        "Cold Outreach",
        "Other",
      ],
      default: "Website",
    },

    lastContactDate: {
      type: Date,
      default: null,
    },

    remarks: {
      type: String,
      trim: true,
      maxlength: 1000,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

customerSchema.index({
  companyName: "text",
  contactPerson: "text",
  email: "text",
  country: "text",
});

module.exports = mongoose.model("Customer", customerSchema);