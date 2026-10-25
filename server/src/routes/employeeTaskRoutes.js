const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getMyTasks,
  updateMyTaskStatus,
} = require("../controllers/employeeTaskController");


// ==========================================
// EMPLOYEE TASKS
// ==========================================

// Get my tasks
router.get(
  "/",
  authMiddleware,
  roleMiddleware("employee"),
  getMyTasks
);


// Update my task status
router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("employee"),
  updateMyTaskStatus
);


module.exports = router;