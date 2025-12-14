const express = require("express");
const router = express.Router();

const ProductController = require("../controller/products");
const Product = require("../models/product");

const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");
const ROLES = require("../config/roles");
const { upload } = require("../controller/app");

// Product model is an object, not a class
const productController = new ProductController(Product);

/* =========================
   ADMIN-ONLY ROUTES
========================= */

// Create product (with image upload)
router.post(
  "/",
  authGuard,
  requireRoles(ROLES.ADMIN),
  upload.single("file"),
  productController.createProduct.bind(productController)
);

// Update product
router.put(
  "/:id",
  authGuard,
  requireRoles(ROLES.ADMIN),
  productController.updateProduct.bind(productController)
);

// Soft delete product
router.delete(
  "/:id",
  authGuard,
  requireRoles(ROLES.ADMIN),
  productController.deleteProduct.bind(productController)
);

/* =========================
   PUBLIC ROUTES
========================= */

// Get all products (pagination supported)
router.get(
  "/",
  productController.getProducts.bind(productController)
);

// Get product by ID
router.get(
  "/:id",
  productController.getProductById.bind(productController)
);

module.exports = router;
