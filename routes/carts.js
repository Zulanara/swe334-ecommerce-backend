const express = require("express");
const router = express.Router();

const cartController = require("../controller/cart");
const authGuard = require("../middleware/authGuard");

/* ========= USER CART ROUTES ========= */

// Get my cart
router.get("/", authGuard, cartController.getMyCart);

// Add item to cart
router.post("/add", authGuard, cartController.addToCart);

// Update cart item quantity
router.put("/item/:id", authGuard, cartController.updateCartItem);

// Remove item from cart
router.delete("/item/:id", authGuard, cartController.removeCartItem);

module.exports = router;
