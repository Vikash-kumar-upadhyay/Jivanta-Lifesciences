const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

const upload = require("../middleware/uploadMiddleware");

const {
  getProducts,
  getAdminProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");


// ==========================================
// PUBLIC PRODUCT ROUTES
// ==========================================

// Get all active products
router.get(
  "/",
  getProducts
);


// ==========================================
// ADMIN PRODUCT ROUTES
// ==========================================

// Get ALL products for admin
// Active + Inactive
router.get(
  "/admin/all",
  authMiddleware,
  roleMiddleware("admin"),
  getAdminProducts
);


// Create product
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  upload.single("image"),
  createProduct
);


// ==========================================
// PUBLIC SINGLE PRODUCT
// ==========================================

// Get single active product
router.get(
  "/:id",
  getProductById
);


// ==========================================
// ADMIN UPDATE PRODUCT
// ==========================================

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  upload.single("image"),
  updateProduct
);


// ==========================================
// ADMIN DELETE PRODUCT
// ==========================================

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteProduct
);


module.exports = router;