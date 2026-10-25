const Product = require("../models/product");
const fs = require("fs");
const path = require("path");

// ==========================================
// DELETE PRODUCT IMAGE FROM SERVER
// ==========================================

const deleteProductImage = (imagePath) => {
  try {
    if (!imagePath) {
      return;
    }

    // Only delete images belonging to product uploads
    if (!imagePath.startsWith("/uploads/products/")) {
      return;
    }

    const fileName = path.basename(imagePath);

    const filePath = path.join(
      __dirname,
      "../uploads/products",
      fileName
    );

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

  } catch (error) {
    console.error(
      "Failed to delete product image:",
      error.message
    );
  }
};


// ==========================================
// GET ALL ACTIVE PRODUCTS
// PUBLIC
// ==========================================

const getProducts = async (req, res) => {
  try {
    const products = await Product.find({
      isActive: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET ALL PRODUCTS
// ADMIN ONLY
// Includes Active + Inactive
// ==========================================

const getAdminProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// GET SINGLE PRODUCT
// PUBLIC
// ==========================================

const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      isActive: true,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================================
// CREATE PRODUCT
// ADMIN ONLY
// ==========================================

const createProduct = async (req, res) => {
  try {

    const {
      name,
      category,
      description,
      composition,
      dosageForm,
      packaging,
    } = req.body;


    // ==========================================
    // VALIDATION
    // ==========================================

    if (!name || !category || !description) {
      return res.status(400).json({
        success: false,
        message:
          "Name, category and description are required",
      });
    }


    // ==========================================
    // IMAGE URL
    // ==========================================

    const image = req.file
      ? `/uploads/products/${req.file.filename}`
      : "";


    // ==========================================
    // CREATE PRODUCT
    // ==========================================

    const product = await Product.create({

      name,
      category,
      description,
      composition,
      dosageForm,
      packaging,
      image,

    });


    res.status(201).json({

      success: true,

      message:
        "Product created successfully",

      product,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message,

    });

  }
};


// ==========================================
// UPDATE PRODUCT
// ADMIN ONLY
// ==========================================

const updateProduct = async (req, res) => {
  try {

    const product = await Product.findById(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }


    // ==========================================
    // STORE OLD IMAGE
    // ==========================================

    const oldImage = product.image;


    // ==========================================
    // GET FORM DATA
    // ==========================================

    const {
      name,
      category,
      description,
      composition,
      dosageForm,
      packaging,
      isActive,
    } = req.body;


    // ==========================================
    // UPDATE FIELDS
    // ==========================================

    if (name !== undefined) {
      product.name = name;
    }

    if (category !== undefined) {
      product.category = category;
    }

    if (description !== undefined) {
      product.description = description;
    }

    if (composition !== undefined) {
      product.composition = composition;
    }

    if (dosageForm !== undefined) {
      product.dosageForm = dosageForm;
    }

    if (packaging !== undefined) {
      product.packaging = packaging;
    }

    if (isActive !== undefined) {
      product.isActive = isActive;
    }


    // ==========================================
    // UPDATE IMAGE
    // ==========================================

    if (req.file) {

      product.image =
        `/uploads/products/${req.file.filename}`;

    }


    // ==========================================
    // SAVE PRODUCT
    // ==========================================

    await product.save();


    // ==========================================
    // DELETE OLD IMAGE
    // Only when a new image was uploaded
    // ==========================================

    if (req.file && oldImage) {
      deleteProductImage(oldImage);
    }


    // ==========================================
    // RESPONSE
    // ==========================================

    res.status(200).json({

      success: true,

      message:
        "Product updated successfully",

      product,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message,

    });

  }
};


// ==========================================
// DELETE PRODUCT
// ADMIN ONLY
// ==========================================

const deleteProduct = async (req, res) => {
  try {

    const product = await Product.findById(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }


    // ==========================================
    // STORE IMAGE PATH
    // ==========================================

    const productImage = product.image;


    // ==========================================
    // DELETE PRODUCT FROM DATABASE
    // ==========================================

    await Product.findByIdAndDelete(
      req.params.id
    );


    // ==========================================
    // DELETE PRODUCT IMAGE
    // ==========================================

    if (productImage) {
      deleteProductImage(productImage);
    }


    // ==========================================
    // RESPONSE
    // ==========================================

    res.status(200).json({

      success: true,

      message:
        "Product deleted successfully",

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
  getProducts,
  getAdminProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};