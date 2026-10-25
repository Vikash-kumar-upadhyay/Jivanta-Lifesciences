const express = require("express");

const {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  getCustomerStats,
} = require("../controllers/customerController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// =====================================================
// ADMIN CUSTOMER MANAGEMENT
// =====================================================

router.use(authMiddleware);
router.use(roleMiddleware("admin"));

// GET /api/admin/customers
router.get("/", getCustomers);

// GET /api/admin/customers/stats
router.get("/stats", getCustomerStats);

// GET /api/admin/customers/:id
router.get("/:id", getCustomerById);

// POST /api/admin/customers
router.post("/", createCustomer);

// PUT /api/admin/customers/:id
router.put("/:id", updateCustomer);

// DELETE /api/admin/customers/:id
router.delete("/:id", deleteCustomer);

module.exports = router;