const express = require("express");
const router = express.Router();

// Import route modules
const authRoutes = require("./auth");
const categoryRoutes = require("./categories");
const brandRoutes = require("./brands");
const productRoutes = require("./products");
const variantRoutes = require("./productVariants");
const cartRoutes = require("./carts");
const orderRoutes = require("./orders");
const paymentRoutes = require("./payments");
const appRoutes = require("./app");
const logRoutes = require("./logs");

// Mount routes
router.use("/auth", authRoutes);
router.use("/categories", categoryRoutes);
router.use("/brands", brandRoutes);
router.use("/products", productRoutes);
router.use("/variants", variantRoutes);
router.use("/cart", cartRoutes);
router.use("/orders", orderRoutes);
router.use("/payments", paymentRoutes);
router.use("/app", appRoutes);
router.use("/logs", logRoutes);
router.use("/orders", orderRoutes);

module.exports = router;





