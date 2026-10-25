const User = require("../models/user");


// ==========================================
// GET MY TEAM
// Manager Only
// ==========================================

const getMyTeam = async (req, res) => {
  try {
    const managerId = req.user.userId;

    const employees = await User.find({
      manager: managerId,
      role: "employee",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: employees.length,
      employees,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  getMyTeam,
};