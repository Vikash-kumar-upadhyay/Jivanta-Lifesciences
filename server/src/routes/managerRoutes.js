const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getMyTeam,
} = require("../controllers/managerController");


// ==========================================
// MANAGER TEAM
// ==========================================

router.get(
  "/team",
  authMiddleware,
  roleMiddleware("manager"),
  getMyTeam
);


module.exports = router;