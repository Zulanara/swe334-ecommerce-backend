const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getAllOrdersAdmin,
  updateOrderStatus
} = require("../controller/orders");

const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");
const ROLES = require("../config/roles");

router.post("/", authGuard, createOrder);
router.get("/my", authGuard, getMyOrders);

router.get(
  "/admin",
  authGuard,
  requireRoles(ROLES.ADMIN),
  getAllOrdersAdmin
);

router.put(
  "/admin/:id/status",
  authGuard,
  requireRoles(ROLES.ADMIN),
  updateOrderStatus
);

module.exports = router;
