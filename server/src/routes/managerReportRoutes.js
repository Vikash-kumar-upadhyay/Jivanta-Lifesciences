const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getManagerReport,
} = require("../controllers/managerReportController");


// ==========================================
// MANAGER REPORT
// ==========================================

router.get(
  "/",
  authMiddleware,
  roleMiddleware("manager"),
  getManagerReport
);


module.exports = router;