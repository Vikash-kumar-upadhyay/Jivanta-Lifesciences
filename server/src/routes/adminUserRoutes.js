const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getAllUsers,
  getAllManagers,
  getUserById,
  createUserByAdmin,
  updateUser,
  deleteUser,
} = require("../controllers/adminUserController");

// ==========================================
// ADMIN USER MANAGEMENT
// ==========================================

// Get all users
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  getAllUsers
);

// Get all managers

router.get(
  "/managers",
  authMiddleware,
  roleMiddleware("admin"),
  getAllManagers
);

// Get single user
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  getUserById
);


// Create user
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  createUserByAdmin
);


// Update user
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateUser
);


// Delete user
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteUser
);


module.exports = router;