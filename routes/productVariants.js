const express = require("express");
const router = express.Router();

const ProductVariantController = require("../controller/productVariants");
const ProductVariant = require("../models/productVariant");

const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");
const ROLES = require("../config/roles");

const controller = new ProductVariantController(ProductVariant);

// PUBLIC: get variants by product
router.get(
  "/product/:id",
  controller.getVariants.bind(controller)
);

// ADMIN: create variant
router.post(
  "/",
  authGuard,
  requireRoles(ROLES.ADMIN),
  controller.createVariant.bind(controller)
);

// ADMIN: update stock
router.put(
  "/:id/stock",
  authGuard,
  requireRoles(ROLES.ADMIN),
  controller.updateStock.bind(controller)
);

// ADMIN: delete variant
router.delete(
  "/:id",
  authGuard,
  requireRoles(ROLES.ADMIN),
  controller.deleteVariant.bind(controller)
);

module.exports = router;
