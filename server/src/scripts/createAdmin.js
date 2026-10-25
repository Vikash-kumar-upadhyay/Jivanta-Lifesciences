const dotenv = require("dotenv");
const mongoose = require("mongoose");
const User = require("../models/user");

dotenv.config();

const createAdmin = async () => {
  try {
    // Connect MongoDB
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    const email = "admin@jivanta.com";
    const password = "Admin@12345";

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log("Admin already exists");

      // Make sure role is admin
      existingAdmin.role = "admin";
      await existingAdmin.save();

      console.log("Admin role updated successfully");
      process.exit(0);
    }

    // Create admin
    const admin = await User.create({
      name: "Jivanta Admin",
      email,
      password,
      role: "admin",
    });

    console.log("================================");
    console.log("Admin created successfully");
    console.log("Email:", admin.email);
    console.log("Role:", admin.role);
    console.log("================================");

    process.exit(0);

  } catch (error) {
    console.error("Error creating admin:", error.message);
    process.exit(1);
  }
};

createAdmin();