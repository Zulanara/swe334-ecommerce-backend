const express = require("express");
const router = express.Router();

const logController = require("../controller/logs");
const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");
const ROLES = require("../config/roles");

router.get(
  "/",
  authGuard,
  requireRoles(ROLES.ADMIN),
  logController.getLogs
);

module.exports = router;
