const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const userRoutes = require("./routes/userRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const adminUserRoutes = require("./routes/adminUserRoutes");
const managerRoutes = require("./routes/managerRoutes");
const managerTaskRoutes = require("./routes/managerTaskRoutes");
const managerReportRoutes = require("./routes/managerReportRoutes");
const adminReportRoutes = require("./routes/adminReportRoutes");
const employeeTaskRoutes = require("./routes/employeeTaskRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const productRoutes = require("./routes/productRoutes");
const inquiryRoutes = require("./routes/inquiryRoutes");
const customerRoutes = require("./routes/customerRoutes");

const app = express();

// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     credentials: true,
//   })
// );
const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);


app.use(express.json());
app.use(cookieParser());

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Jivanta-Lifesciences API is running 🚀",
  });
});

app.use("/api/users", userRoutes);
app.use("/api/protected", protectedRoutes);
app.use("/api/admin/users", adminUserRoutes);
app.use("/api/manager", managerRoutes);
app.use("/api/manager/tasks", managerTaskRoutes);
app.use(
  "/api/manager/reports",
  managerReportRoutes
);
app.use(
  "/api/admin/reports",
  adminReportRoutes
);
app.use("/api/employee/tasks", employeeTaskRoutes);
app.use("/api/employee", employeeRoutes);
app.use("/api/products", productRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/admin/customers", customerRoutes);
module.exports = app;
