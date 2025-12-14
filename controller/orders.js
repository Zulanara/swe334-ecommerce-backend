const Order = require("../models/order");

/* =========================
   CREATE ORDER
========================= */
async function createOrder(req, res, next) {
  try {
    const order = await Order.createFromCart(req.user.id);
    res.status(201).json({
      success: true,
      order
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
}

/* =========================
   USER ORDERS
========================= */
async function getMyOrders(req, res) {
  const orders = await Order.getUserOrders(req.user.id);
  res.json(orders);
}

/* =========================
   ADMIN ORDERS
========================= */
async function getAllOrdersAdmin(req, res) {
  const orders = await Order.findAllForAdmin();
  res.json(orders);
}

/* =========================
   ADMIN UPDATE STATUS
========================= */
async function updateOrderStatus(req, res) {
  const { status } = req.body;
  await Order.updateStatus(req.params.id, status);
  res.json({ message: "Order status updated" });
}

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrdersAdmin,
  updateOrderStatus
};
