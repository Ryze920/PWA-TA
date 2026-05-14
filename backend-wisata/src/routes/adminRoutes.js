// src/routes/adminRoutes.js
const express = require("express");
const router = express.Router();

// IMPORT MIDDLEWARE DULU
const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// IMPORT CONTROLLER
const { dashboard } = require("../controllers/adminController");

// ROUTE
router.get("/dashboard", protect, adminOnly, dashboard);

module.exports = router;
