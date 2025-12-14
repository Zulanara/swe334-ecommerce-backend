const express = require("express");
const router = express.Router();

const paymentController = require("../controller/payments");
const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");
const ROLES = require("../config/roles");

/* ===== USER ===== */
router.get(
  "/my",
  authGuard,
  paymentController.getMyPayments
);

/* ===== ADMIN ===== */
router.get(
  "/admin",
  authGuard,
  requireRoles(ROLES.ADMIN),
  paymentController.getAllPayments
);

router.put(
  "/admin/:id/status",
  authGuard,
  requireRoles(ROLES.ADMIN),
  paymentController.updatePaymentStatus
);

router.delete(
  "/admin/:id",
  authGuard,
  requireRoles(ROLES.ADMIN),
  paymentController.deletePayment
);

module.exports = router;
