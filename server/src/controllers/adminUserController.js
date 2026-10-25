
const mongoose = require("mongoose");
const User = require("../models/user");

const ALLOWED_ROLES = ["admin", "manager", "employee"];

// Common error handler
const handleControllerError = (res, error) => {
  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Email already exists",
    });
  }

  console.error("Admin user controller error:", error);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

// Validate MongoDB ObjectId
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// ==========================================
// GET ALL USERS
// Admin Only
// ==========================================
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .populate("manager", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
};

// ==========================================
// GET ALL MANAGERS
// Admin Only
// ==========================================
const getAllManagers = async (req, res) => {
  try {
    const managers = await User.find({ role: "manager" })
      .select("_id name email")
      .sort({ name: 1 });

    return res.status(200).json({
      success: true,
      count: managers.length,
      managers,
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
};

// ==========================================
// GET SINGLE USER
// Admin Only
// ==========================================
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(id)
      .select("-password")
      .populate("manager", "name email");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
};

// ==========================================
// CREATE USER BY ADMIN
// Admin Only
// ==========================================
const createUserByAdmin = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role: requestedRole,
      manager,
    } = req.body;

    const userRole = requestedRole || "employee";

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long",
      });
    }

    if (!ALLOWED_ROLES.includes(userRole)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    let managerId = null;

    if (userRole === "employee") {
      if (!manager || !isValidId(manager)) {
        return res.status(400).json({
          success: false,
          message: "A valid manager is required for an employee",
        });
      }

      const managerUser = await User.findOne({
        _id: manager,
        role: "manager",
      });

      if (!managerUser) {
        return res.status(400).json({
          success: false,
          message: "Selected manager does not exist",
        });
      }

      managerId = managerUser._id;
    } else if (manager) {
      return res.status(400).json({
        success: false,
        message: "Only employees can be assigned a manager",
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: userRole,
      manager: managerId,
    });

    const createdUser = await User.findById(user._id)
      .select("-password")
      .populate("manager", "name email");

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      user: createdUser,
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
};

// ==========================================
// UPDATE USER
// Admin Only
// ==========================================
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, role, manager } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Validate fields if supplied
    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty",
        });
      }
    }

    if (email !== undefined) {
      if (typeof email !== "string" || !email.trim()) {
        return res.status(400).json({
          success: false,
          message: "Email cannot be empty",
        });
      }
    }

    if (password !== undefined) {
      if (typeof password !== "string" || !password) {
        return res.status(400).json({
          success: false,
          message: "Password cannot be empty",
        });
      }

      if (password.length < 8) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 8 characters long",
        });
      }
    }

    if (
      role !== undefined &&
      !ALLOWED_ROLES.includes(role)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid role",
      });
    }

    const updatedRole = role !== undefined ? role : user.role;
    const isSelf = user._id.toString() === req.user.userId;

    // Prevent the logged-in admin from demoting themself
    if (isSelf && updatedRole !== "admin") {
      return res.status(400).json({
        success: false,
        message: "You cannot change your own admin role",
      });
    }

    // Do not allow role downgrade while this user has reports
    if (
      user.role === "manager" &&
      updatedRole !== "manager"
    ) {
      const assignedUsers = await User.countDocuments({
        manager: user._id,
      });

      if (assignedUsers > 0) {
        return res.status(409).json({
          success: false,
          message:
            "Reassign this manager's employees before changing their role",
        });
      }
    }

    // Prevent removing the last admin
    if (user.role === "admin" && updatedRole !== "admin") {
      const adminCount = await User.countDocuments({
        role: "admin",
      });

      if (adminCount <= 1) {
        return res.status(409).json({
          success: false,
          message: "The last admin cannot be demoted",
        });
      }
    }

    // Update email safely
    if (email !== undefined) {
      const normalizedEmail = email.trim().toLowerCase();

      const existingUser = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: user._id },
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "Email already exists",
        });
      }

      user.email = normalizedEmail;
    }

    if (name !== undefined) {
      user.name = name.trim();
    }

    // Manager assignment
    if (updatedRole === "employee") {
      const managerId =
        manager !== undefined ? manager : user.manager;

      if (!managerId || !isValidId(managerId)) {
        return res.status(400).json({
          success: false,
          message: "A valid manager is required for an employee",
        });
      }

      const managerUser = await User.findOne({
        _id: managerId,
        role: "manager",
      });

      if (!managerUser) {
        return res.status(400).json({
          success: false,
          message: "Selected manager does not exist",
        });
      }

      user.manager = managerUser._id;
    } else {
      if (manager) {
        return res.status(400).json({
          success: false,
          message: "Only employees can be assigned a manager",
        });
      }

      user.manager = null;
    }

    user.role = updatedRole;

    // User model pre-save middleware hashes this password
    if (password !== undefined) {
      user.password = password;
    }

    await user.save();

    const updatedUser = await User.findById(user._id)
      .select("-password")
      .populate("manager", "name email");

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
};

// ==========================================
// DELETE USER
// Admin Only
// ==========================================
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Prevent deleting own account
    if (user._id.toString() === req.user.userId) {
      return res.status(400).json({
        success: false,
        message: "You cannot delete your own account",
      });
    }

    // Prevent deleting the last admin
    if (user.role === "admin") {
      const adminCount = await User.countDocuments({
        role: "admin",
      });

      if (adminCount <= 1) {
        return res.status(409).json({
          success: false,
          message: "The last admin cannot be deleted",
        });
      }
    }

    // Prevent deleting a manager who still has assigned users
    if (user.role === "manager") {
      const assignedUsers = await User.countDocuments({
        manager: user._id,
      });

      if (assignedUsers > 0) {
        return res.status(409).json({
          success: false,
          message:
            "Reassign this manager's employees before deleting the manager",
        });
      }
    }

    await User.findByIdAndDelete(user._id);

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    return handleControllerError(res, error);
  }
};

module.exports = {
  getAllUsers,
  getAllManagers,
  getUserById,
  createUserByAdmin,
  updateUser,
  deleteUser,
};
