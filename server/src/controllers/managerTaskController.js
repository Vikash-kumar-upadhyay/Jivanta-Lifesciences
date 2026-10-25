const Task = require("../models/task");
const User = require("../models/user");


// ==========================================
// CREATE TASK
// Manager Only
// ==========================================

const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      assignedTo,
      priority,
      dueDate,
    } = req.body;

    // Required fields
    if (!title || !description || !assignedTo) {
      return res.status(400).json({
        success: false,
        message:
          "Title, description and assigned employee are required",
      });
    }

    // Check employee
    const employee = await User.findOne({
      _id: assignedTo,
      role: "employee",
      manager: req.user.userId,
    });

    if (!employee) {
      return res.status(403).json({
        success: false,
        message:
          "You can only assign tasks to employees in your team",
      });
    }

    // Create task
    const task = await Task.create({
      title,
      description,
      assignedTo,
      assignedBy: req.user.userId,
      priority: priority || "medium",
      dueDate: dueDate || null,
    });

    const populatedTask = await Task.findById(task._id)
  .populate(
    "assignedTo",
    "name email role"
  );

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task: populatedTask,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// GET MANAGER TASKS
// Manager Only
// ==========================================

const getManagerTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      assignedBy: req.user.userId,
    })
      .populate(
        "assignedTo",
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
// UPDATE TASK
// Manager Only
// ==========================================

const updateTask = async (req, res) => {
  try {
    const {
      title,
      description,
      assignedTo,
      priority,
      dueDate,
      status,
    } = req.body;

    const task = await Task.findOne({
      _id: req.params.id,
      assignedBy: req.user.userId,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // If employee is changed,
    // verify that employee belongs to manager's team
    if (assignedTo) {
      const employee = await User.findOne({
        _id: assignedTo,
        role: "employee",
        manager: req.user.userId,
      });

      if (!employee) {
        return res.status(403).json({
          success: false,
          message:
            "You can only assign tasks to employees in your team",
        });
      }

      task.assignedTo = assignedTo;
    }

    if (title) {
      task.title = title;
    }

    if (description) {
      task.description = description;
    }

    if (priority) {
      task.priority = priority;
    }

    if (dueDate !== undefined) {
      task.dueDate = dueDate || null;
    }

    if (status) {
      task.status = status;
    }

    await task.save();

    const updatedTask = await Task.findById(task._id)
      .populate(
        "assignedTo",
        "name email role"
      );

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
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
// DELETE TASK
// Manager Only
// ==========================================

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      assignedBy: req.user.userId,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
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
  createTask,
  getManagerTasks,
  updateTask,
  deleteTask,
};