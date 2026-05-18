const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const { dashboard, scanOrderQr } = require("../controllers/adminController");

router.get("/dashboard", protect, adminOnly, dashboard);

router.post("/scan", protect, adminOnly, scanOrderQr);

module.exports = router;
