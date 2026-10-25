const User = require("../models/user");
const Task = require("../models/task");


// ==========================================
// GET MANAGER REPORT
// Manager Only
// ==========================================

const getManagerReport = async (req, res) => {
  try {
    // Logged-in manager ID
    const managerId = req.user.userId;


    // ==========================================
    // GET MANAGER'S TEAM
    // ==========================================

    const team = await User.find({
      manager: managerId,
      role: "employee",
    }).select("_id name email");


    // ==========================================
    // GET MANAGER'S TASKS
    // ==========================================

    const tasks = await Task.find({
      assignedBy: managerId,
    }).select(
      "title assignedTo status priority dueDate createdAt"
    );


    // ==========================================
    // TASK STATISTICS
    // ==========================================

    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
      (task) => task.status === "pending"
    ).length;

    const inProgressTasks = tasks.filter(
      (task) => task.status === "in-progress"
    ).length;

    const completedTasks = tasks.filter(
      (task) => task.status === "completed"
    ).length;


    // ==========================================
    // PRIORITY STATISTICS
    // ==========================================

    const highPriorityTasks = tasks.filter(
      (task) => task.priority === "high"
    ).length;


    // ==========================================
    // SEND REPORT
    // ==========================================

    res.status(200).json({
      success: true,

      report: {
        totalEmployees: team.length,

        totalTasks,

        pendingTasks,

        inProgressTasks,

        completedTasks,

        highPriorityTasks,
      },
    });

  } catch (error) {

    console.error(
      "Manager report error:",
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
  getManagerReport,
};