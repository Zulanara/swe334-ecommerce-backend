const Cart = require("../models/cart");

// GET /cart
// Get current user's active cart
exports.getMyCart = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.getOrCreateCart(userId);
    const items = await Cart.getCartDetails(cart.id);

    res.status(200).json({
      success: true,
      cart_id: cart.id,
      items
    });
  } catch (err) {
    next(err);
  }
};

// POST /cart/add
// Add PRODUCT to cart (product-based)
exports.addToCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { product_id, quantity } = req.body;

    if (!product_id || !quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "product_id болон quantity шаардлагатай"
      });
    }

    const cart = await Cart.getOrCreateCart(userId);
    const result = await Cart.addItem(cart.id, product_id, quantity);

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    if (err.message === "Not enough stock") {
      return res.status(400).json({
        success: false,
        message: "Агуулахад хангалттай үлдэгдэл алга"
      });
    }
    if (err.message === "Product not found") {
      return res.status(404).json({
        success: false,
        message: "Бараа олдсонгүй"
      });
    }
    next(err);
  }
};

// PUT /cart/item/:id
// Update cart item quantity
exports.updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity буруу байна"
      });
    }

    const result = await Cart.updateItem(req.params.id, quantity);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Cart item олдсонгүй"
      });
    }

    res.status(200).json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    next(err);
  }
};

// DELETE /cart/item/:id
// Remove item from cart
exports.removeCartItem = async (req, res, next) => {
  try {
    await Cart.removeItem(req.params.id);

    res.status(200).json({
      success: true,
      message: "Бараа сагснаас хасагдлаа"
    });
  } catch (err) {
    next(err);
  }
};
