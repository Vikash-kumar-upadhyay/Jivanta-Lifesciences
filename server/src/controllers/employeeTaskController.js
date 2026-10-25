const Task = require("../models/task");


// ==========================================
// GET MY TASKS
// Employee Only
// ==========================================

const getMyTasks = async (req, res) => {
  try {
    const employeeId = req.user.userId;

    const tasks = await Task.find({
      assignedTo: employeeId,
    })
      .populate(
        "assignedBy",
        "name email role"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// UPDATE MY TASK STATUS
// Employee Only
// ==========================================

const updateMyTaskStatus = async (req, res) => {
  try {
    const employeeId = req.user.userId;

    const { status } = req.body;

    // Check status
    const allowedStatuses = [
      "pending",
      "in-progress",
      "completed",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status",
      });
    }

    // Find task assigned to logged-in employee
    const task = await Task.findOne({
      _id: req.params.id,
      assignedTo: employeeId,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // Update status
    task.status = status;

    await task.save();

    const updatedTask = await Task.findById(task._id)
      .populate(
        "assignedBy",
        "name email role"
      );

    res.status(200).json({
      success: true,
      message: "Task status updated successfully",
      task: updatedTask,
    });

  } catch (error) {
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
  getMyTasks,
  updateMyTaskStatus,
};