const express = require("express");

const router = express.Router();

// ======================================================
// MIDDLEWARE
// ======================================================

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// ======================================================
// CONTROLLERS
// ======================================================

const {
  createInquiry,
  getAllInquiries,
  getInquiryById,
  updateInquiry,
  deleteInquiry,
} = require("../controllers/inquiryController");

// ======================================================
// CREATE INQUIRY / RFQ
// PUBLIC
// ======================================================

router.post("/", createInquiry);

// ======================================================
// GET ALL INQUIRIES
// ADMIN ONLY
// ======================================================

router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  getAllInquiries
);

// ======================================================
// GET SINGLE INQUIRY
// ADMIN ONLY
// ======================================================

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  getInquiryById
);

// ======================================================
// UPDATE INQUIRY
// ADMIN ONLY
// ======================================================

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateInquiry
);

// ======================================================
// DELETE INQUIRY
// ADMIN ONLY
// ======================================================

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteInquiry
);

// ======================================================
// EXPORT
// ======================================================

module.exports = router;