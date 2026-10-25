const express = require("express");

const router = express.Router();

const {
  createUser,
  loginUser,
} = require("../controllers/userController");


// Register
router.post("/", createUser);


// Login
router.post("/login", loginUser);


module.exports = router;