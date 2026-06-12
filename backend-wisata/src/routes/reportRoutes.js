// src/routes/reportRoutes.js

const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");
const { exportSalesReport } = require("../controllers/reportController");

router.get("/sales/export", protect, adminOnly, exportSalesReport);

module.exports = router;
