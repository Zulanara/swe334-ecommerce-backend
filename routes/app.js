const express = require("express");
const { uploadSingle } = require("../controller/app");
const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");
const ROLES = require("../config/roles");

const router = express.Router();

// Admin uploads
router.post(
  "/upload",
  authGuard,
  requireRoles(ROLES.ADMIN),
  uploadSingle
);

module.exports = router;
