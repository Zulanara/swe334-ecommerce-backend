const express = require("express");
const router = express.Router();

const categoryController = require("../controller/categories");
const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");
const ROLES = require("../config/roles");

/* ========= PUBLIC ========= */

router.get("/", categoryController.getCategories);
router.get("/:id", categoryController.getCategory);

/* ========= ADMIN ========= */

router.post(
  "/",
  authGuard,
  requireRoles(ROLES.ADMIN),
  categoryController.createCategory
);

router.put(
  "/:id",
  authGuard,
  requireRoles(ROLES.ADMIN),
  categoryController.updateCategory
);

router.delete(
  "/:id",
  authGuard,
  requireRoles(ROLES.ADMIN),
  categoryController.deleteCategory
);

module.exports = router;
