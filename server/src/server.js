// const dotenv = require("dotenv");

// // Load environment variables first
// dotenv.config();

// const app = require("./app");
// const connectDB = require("./config/db");
// const { verifyEmailConnection } = require("./config/email");

// // Connect MongoDB
// connectDB();

// // Verify Email Service
// verifyEmailConnection();

// // Server Port
// const PORT = process.env.PORT || 5000;

// // Start Server
// app.listen(PORT, () => {
//   console.log(
//     `Jivanta-Lifesciences server running on port ${PORT}`
//   );
// });



const dotenv = require("dotenv");

// Load environment variables first
dotenv.config();

const app = require("./app");
const connectDB = require("./config/db");
const { verifyEmailConnection } = require("./config/email");

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server after MongoDB connection
const startServer = async () => {
  try {
    await connectDB();

    // Verify Email Service
    verifyEmailConnection();

    app.listen(PORT, () => {
      console.log(
        `Jivanta-Lifesciences server running on port ${PORT}`
      );
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
