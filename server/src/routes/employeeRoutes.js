const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getMyProfile,
} = require("../controllers/employeeController");


// ==========================================
// EMPLOYEE PROFILE
// ==========================================

router.get(
  "/profile",
  authMiddleware,
  roleMiddleware("employee"),
  getMyProfile
);


module.exports = router;