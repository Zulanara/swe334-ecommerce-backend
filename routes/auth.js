const express = require("express");
const {
  register,
  login,
  profile,
  forgotPassword,
  resetPassword,
  deactivateUser
} = require("../controller/users");

const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");
const { ADMIN, USER } = require("../config/roles");

const router = express.Router();

// =======================
// Public routes
// =======================
router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// =======================
// Protected routes
// =======================
router.get("/profile", authGuard, profile);

// =======================
// Admin-only routes
// =======================
router.get(
  "/admin-dashboard",
  authGuard,
  requireRoles(ADMIN),
  (req, res) => {
    res.json({
      message: "Welcome, Admin!",
      user: req.user,
    });
  }
);

// 🔥 Deactivate user (ADMIN)
router.put(
  "/users/:id/deactivate",
  authGuard,
  requireRoles(ADMIN),
  deactivateUser
);

// =======================
// User routes
// =======================
router.get(
  "/user-home",
  authGuard,
  requireRoles(USER, ADMIN),
  (req, res) => {
    res.json({
      message: "Welcome!",
      user: req.user,
    });
  }
);

module.exports = router;
