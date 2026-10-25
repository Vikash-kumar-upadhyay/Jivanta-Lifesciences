const mongoose = require("mongoose");
const Customer = require("../models/customer");

// =====================================================
// GENERATE BUYER ID
// =====================================================

const generateBuyerId = async () => {
  const lastCustomer = await Customer.findOne()
    .sort({ createdAt: -1 })
    .select("buyerId")
    .lean();

  if (!lastCustomer?.buyerId) {
    return "BUY-0001";
  }

  const match = lastCustomer.buyerId.match(/(\d+)$/);

  if (!match) {
    return "BUY-0001";
  }

  const nextNumber = Number(match[1]) + 1;

  return `BUY-${String(nextNumber).padStart(4, "0")}`;
};

// =====================================================
// GET ALL CUSTOMERS
// =====================================================

const getCustomers = async (req, res) => {
  try {
    const {
      search = "",
      country = "",
      status = "",
      businessType = "",
    } = req.query;

    const filter = {};

    if (search.trim()) {
      const searchRegex = new RegExp(search.trim(), "i");

      filter.$or = [
        { buyerId: searchRegex },
        { companyName: searchRegex },
        { contactPerson: searchRegex },
        { email: searchRegex },
        { country: searchRegex },
      ];
    }

    if (country.trim()) {
      filter.country = new RegExp(`^${escapeRegex(country.trim())}$`, "i");
    }

    if (status.trim()) {
      filter.status = status.trim();
    }

    if (businessType.trim()) {
      filter.businessType = businessType.trim();
    }

    const customers = await Customer.find(filter)
      .populate("createdBy", "name email")
      .populate("updatedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: customers.length,
      customers,
    });
  } catch (error) {
    console.error("Get customers error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch customers",
    });
  }
};

// =====================================================
// GET CUSTOMER BY ID
// =====================================================

const getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer ID",
      });
    }

    const customer = await Customer.findById(id)
      .populate("createdBy", "name email")
      .populate("updatedBy", "name email");

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    res.status(200).json({
      success: true,
      customer,
    });
  } catch (error) {
    console.error("Get customer error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch customer",
    });
  }
};

// =====================================================
// CREATE CUSTOMER
// =====================================================

const createCustomer = async (req, res) => {
  try {
    const {
      companyName,
      country,
      city,
      address,
      contactPerson,
      designation,
      email,
      phone,
      whatsapp,
      website,
      businessType,
      productsInterested,
      paymentTerms,
      preferredCurrency,
      incoterm,
      preferredPort,
      taxVatNumber,
      importLicenseNumber,
      status,
      source,
      lastContactDate,
      remarks,
    } = req.body;

    if (!companyName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Company name is required",
      });
    }

    if (!country?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Country is required",
      });
    }

    if (!contactPerson?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Contact person is required",
      });
    }

    if (!email?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingCustomer = await Customer.findOne({
      email: normalizedEmail,
    });

    if (existingCustomer) {
      return res.status(409).json({
        success: false,
        message: "A customer with this email already exists",
      });
    }

    const buyerId = await generateBuyerId();

    const customer = await Customer.create({
      buyerId,
      companyName: companyName.trim(),
      country: country.trim(),
      city: city?.trim() || "",
      address: address?.trim() || "",
      contactPerson: contactPerson.trim(),
      designation: designation?.trim() || "",
      email: normalizedEmail,
      phone: phone?.trim() || "",
      whatsapp: whatsapp?.trim() || "",
      website: website?.trim() || "",
      businessType: businessType || "Distributor",
      productsInterested: Array.isArray(productsInterested)
        ? productsInterested
        : [],
      paymentTerms: paymentTerms?.trim() || "",
      preferredCurrency: preferredCurrency?.trim() || "USD",
      incoterm: incoterm?.trim() || "",
      preferredPort: preferredPort?.trim() || "",
      taxVatNumber: taxVatNumber?.trim() || "",
      importLicenseNumber: importLicenseNumber?.trim() || "",
      status: status || "Prospect",
      source: source || "Website",
      lastContactDate: lastContactDate || null,
      remarks: remarks?.trim() || "",
      createdBy: req.user?.userId || null,
      updatedBy: req.user?.userId || null,
    });

    res.status(201).json({
      success: true,
      message: "Customer created successfully",
      customer,
    });
  } catch (error) {
    console.error("Create customer error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Customer already exists",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to create customer",
    });
  }
};

// =====================================================
// UPDATE CUSTOMER
// =====================================================

const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer ID",
      });
    }

    const customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    const {
      companyName,
      country,
      city,
      address,
      contactPerson,
      designation,
      email,
      phone,
      whatsapp,
      website,
      businessType,
      productsInterested,
      paymentTerms,
      preferredCurrency,
      incoterm,
      preferredPort,
      taxVatNumber,
      importLicenseNumber,
      status,
      source,
      lastContactDate,
      remarks,
    } = req.body;

    if (!companyName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Company name is required",
      });
    }

    if (!country?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Country is required",
      });
    }

    if (!contactPerson?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Contact person is required",
      });
    }

    if (!email?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const duplicate = await Customer.findOne({
      email: normalizedEmail,
      _id: { $ne: id },
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "Another customer already uses this email",
      });
    }

    customer.companyName = companyName.trim();
    customer.country = country.trim();
    customer.city = city?.trim() || "";
    customer.address = address?.trim() || "";
    customer.contactPerson = contactPerson.trim();
    customer.designation = designation?.trim() || "";
    customer.email = normalizedEmail;
    customer.phone = phone?.trim() || "";
    customer.whatsapp = whatsapp?.trim() || "";
    customer.website = website?.trim() || "";
    customer.businessType = businessType || "Distributor";
    customer.productsInterested = Array.isArray(productsInterested)
      ? productsInterested
      : [];
    customer.paymentTerms = paymentTerms?.trim() || "";
    customer.preferredCurrency = preferredCurrency?.trim() || "USD";
    customer.incoterm = incoterm?.trim() || "";
    customer.preferredPort = preferredPort?.trim() || "";
    customer.taxVatNumber = taxVatNumber?.trim() || "";
    customer.importLicenseNumber = importLicenseNumber?.trim() || "";
    customer.status = status || "Prospect";
    customer.source = source || "Website";
    customer.lastContactDate = lastContactDate || null;
    customer.remarks = remarks?.trim() || "";
    customer.updatedBy = req.user?.userId || null;

    await customer.save();

    res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      customer,
    });
  } catch (error) {
    console.error("Update customer error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update customer",
    });
  }
};

// =====================================================
// DELETE CUSTOMER
// =====================================================

const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer ID",
      });
    }

    const customer = await Customer.findByIdAndDelete(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Customer deleted successfully",
    });
  } catch (error) {
    console.error("Delete customer error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete customer",
    });
  }
};

// =====================================================
// CUSTOMER STATISTICS
// =====================================================

const getCustomerStats = async (req, res) => {
  try {
    const [
      total,
      active,
      inactive,
      prospects,
      blocked,
      countries,
    ] = await Promise.all([
      Customer.countDocuments(),
      Customer.countDocuments({ status: "Active" }),
      Customer.countDocuments({ status: "Inactive" }),
      Customer.countDocuments({ status: "Prospect" }),
      Customer.countDocuments({ status: "Blocked" }),
      Customer.distinct("country"),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        total,
        active,
        inactive,
        prospects,
        blocked,
        countries: countries.length,
      },
    });
  } catch (error) {
    console.error("Customer stats error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch customer statistics",
    });
  }
};

// =====================================================
// ESCAPE REGEX
// =====================================================

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

module.exports = {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  getCustomerStats,
};