const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getAdminReport,
} = require("../controllers/adminReportController");


// ==========================================
// ADMIN BUSINESS REPORT
// ==========================================

router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  getAdminReport
);


module.exports = router;