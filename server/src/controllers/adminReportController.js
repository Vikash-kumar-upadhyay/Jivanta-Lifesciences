const User = require("../models/user");
const Task = require("../models/task");
const Inquiry = require("../models/inquiry");
const Product = require("../models/product");


// ==========================================
// ADMIN BUSINESS REPORT
// Admin Only
// ==========================================

const getAdminReport = async (req, res) => {
  try {

    // ==========================================
    // USERS
    // ==========================================

    const totalUsers = await User.countDocuments();

    const totalManagers = await User.countDocuments({
      role: "manager",
    });

    const totalEmployees = await User.countDocuments({
      role: "employee",
    });


    // ==========================================
    // TEAM / TASK OVERVIEW
    // ==========================================

    const totalTasks = await Task.countDocuments();

    const pendingTasks = await Task.countDocuments({
      status: "pending",
    });

    const inProgressTasks = await Task.countDocuments({
      status: "in-progress",
    });

    const completedTasks = await Task.countDocuments({
      status: "completed",
    });


    // ==========================================
    // INQUIRY / RFQ OVERVIEW
    // ==========================================

    const totalInquiries = await Inquiry.countDocuments();

    const newInquiries = await Inquiry.countDocuments({
      status: "new",
    });

    const inquiryInProgress = await Inquiry.countDocuments({
      status: "in-progress",
    });

    const quotedInquiries = await Inquiry.countDocuments({
      status: "quoted",
    });

    const wonInquiries = await Inquiry.countDocuments({
      status: "won",
    });

    const lostInquiries = await Inquiry.countDocuments({
      status: "lost",
    });

    const closedInquiries = await Inquiry.countDocuments({
      status: "closed",
    });


    // ==========================================
    // COUNTRY-WISE INQUIRY / EXPORT MARKET
    // ==========================================

    const countryWiseInquiries =
      await Inquiry.aggregate([
        {
          $group: {
            _id: "$country",
            total: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            total: -1,
          },
        },
      ]);


    // ==========================================
    // INQUIRY SOURCE
    // ==========================================

    const inquirySources =
      await Inquiry.aggregate([
        {
          $group: {
            _id: "$source",
            total: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            total: -1,
          },
        },
      ]);


    // ==========================================
    // PRODUCT OVERVIEW
    // ==========================================

    const totalProducts =
      await Product.countDocuments();


    // ==========================================
    // CATEGORY-WISE PRODUCTS
    // ==========================================

    const categoryWiseProducts =
      await Product.aggregate([
        {
          $group: {
            _id: "$category",
            total: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            total: -1,
          },
        },
      ]);


    // ==========================================
    // MONTHLY INQUIRY PERFORMANCE
    // ==========================================

    const monthlyInquiries =
      await Inquiry.aggregate([
        {
          $group: {
            _id: {
              year: {
                $year: "$inquiryDate",
              },
              month: {
                $month: "$inquiryDate",
              },
            },
            total: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            "_id.year": 1,
            "_id.month": 1,
          },
        },
      ]);


    // ==========================================
    // RESPONSE
    // ==========================================

    res.status(200).json({
      success: true,

      report: {

        // --------------------------------------
        // BUSINESS OVERVIEW
        // --------------------------------------

        businessOverview: {
          totalInquiries,
          newInquiries,
          inquiryInProgress,
          quotedInquiries,
          wonInquiries,
          lostInquiries,
          closedInquiries,

          customers: 0,
          quotations: 0,
          proformaInvoices: 0,
          invoices: 0,

          exportValue: 0,
        },


        // --------------------------------------
        // EXPORT OVERVIEW
        // --------------------------------------

        exportOverview: {
          countryWiseInquiries,
          topExportMarkets: countryWiseInquiries,
          monthlyExportPerformance:
            monthlyInquiries,
          salesExportValue: 0,
        },


        // --------------------------------------
        // PRODUCT OVERVIEW
        // --------------------------------------

        productOverview: {
          totalProducts,
          categoryWiseProducts,
        },


        // --------------------------------------
        // ORDER / SHIPMENT
        // --------------------------------------

        orderShipmentOverview: {
          quotations: 0,
          proformaInvoices: 0,
          invoices: 0,
          packingLists: 0,
          shipments: 0,
        },


        // --------------------------------------
        // TEAM OVERVIEW
        // --------------------------------------

        teamOverview: {
          totalUsers,
          managers: totalManagers,
          employees: totalEmployees,

          taskPerformance: {
            total: totalTasks,
            pending: pendingTasks,
            inProgress: inProgressTasks,
            completed: completedTasks,
          },
        },


        // --------------------------------------
        // INQUIRY SOURCES
        // --------------------------------------

        inquirySources,

      },
    });

  } catch (error) {

    console.error(
      "Admin report error:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// EXPORT
// ==========================================

module.exports = {
  getAdminReport,
};