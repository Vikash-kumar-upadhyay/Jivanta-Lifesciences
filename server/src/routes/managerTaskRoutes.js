const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  createTask,
  getManagerTasks,
  updateTask,
  deleteTask,
} = require("../controllers/managerTaskController");


// ==========================================
// MANAGER TASK MANAGEMENT
// ==========================================


// Create Task
router.post(
  "/",
  authMiddleware,
  roleMiddleware("manager"),
  createTask
);


// Get Manager's Tasks
router.get(
  "/",
  authMiddleware,
  roleMiddleware("manager"),
  getManagerTasks
);


// Update Task
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("manager"),
  updateTask
);


// Delete Task
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("manager"),
  deleteTask
);


module.exports = router;