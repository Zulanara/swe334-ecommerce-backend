const express = require("express");
const router = express.Router();
const { createBrand, updateBrand, deleteBrand, getAllBrands } = require("../controller/brands");
const authGuard = require("../middleware/authGuard");
const { requireRoles } = require("../middleware/roleGuard");
const { ADMIN } = require("../config/roles");

router.post("/", authGuard, requireRoles(ADMIN), createBrand);
router.put("/:id", authGuard, requireRoles(ADMIN), updateBrand);
router.delete("/:id", authGuard, requireRoles(ADMIN), deleteBrand);
router.get("/", getAllBrands); // public view

module.exports = router;
