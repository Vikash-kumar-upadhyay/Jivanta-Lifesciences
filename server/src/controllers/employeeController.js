const User = require("../models/user");

// ==========================================
// GET MY PROFILE
// Employee Only
// ==========================================

const getMyProfile = async (req, res) => {
  try {
    const employeeId = req.user.userId;

    const employee = await User.findById(employeeId)
      .select("-password")
      .populate(
        "manager",
        "name email role"
      );

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      employee,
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
  getMyProfile,
};