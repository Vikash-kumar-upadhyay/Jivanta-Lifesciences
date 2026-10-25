const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// ==========================================
// 1. PROFILE
// Any logged-in user can access
// ==========================================
router.get(
  "/profile",
  authMiddleware,
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "You have accessed a protected route",
      user: req.user,
    });
  }
);


// ==========================================
// 2. ADMIN ONLY
// Only admin can access
// ==========================================
router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Admin. You have admin access.",
      user: req.user,
    });
  }
);


// ==========================================
// 3. MANAGER
// Admin + Manager can access
// ==========================================
router.get(
  "/manager",
  authMiddleware,
  roleMiddleware("admin", "manager"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "You have manager-level access.",
      user: req.user,
    });
  }
);


// ==========================================
// 4. EMPLOYEE
// Admin + Manager + Employee can access
// ==========================================
router.get(
  "/employee",
  authMiddleware,
  roleMiddleware("admin", "manager", "employee"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "You have employee-level access.",
      user: req.user,
    });
  }
);


module.exports = router;