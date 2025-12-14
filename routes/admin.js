const express = require("express");
const router = express.Router();
const { getAllUsers } = require("../controller/users");
const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");
const { ADMIN } = require("../config/roles");

router.get("/users", authGuard, requireRoles(ADMIN), getAllUsers);

module.exports = router;
