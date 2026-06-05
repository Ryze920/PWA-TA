// src/routes/offlineSaleRoutes.js

const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const {
  getOfflineSales,
  createOfflineSale,
  updateOfflineSale,
  deleteOfflineSale,
} = require("../controllers/offlineSaleController");

router.get("/", protect, adminOnly, getOfflineSales);
router.post("/", protect, adminOnly, createOfflineSale);
router.put("/:id", protect, adminOnly, updateOfflineSale);
router.delete("/:id", protect, adminOnly, deleteOfflineSale);

module.exports = router;
