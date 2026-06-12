// src/routes/paymentRoutes.js

const express = require("express");
const router = express.Router();

const { optionalProtect } = require("../middleware/authMiddleware");

const {
  createPayment,
  handleMidtransNotification,
  markOrderPaidDev,
  syncPaymentStatus,
} = require("../controllers/paymentController");

// CREATE SNAP PAYMENT
router.post("/create", optionalProtect, createPayment);

// WEBHOOK MIDTRANS
router.post("/notification", handleMidtransNotification);

// CEK STATUS PAYMENT KE MIDTRANS SECARA MANUAL
router.post("/sync-status", optionalProtect, syncPaymentStatus);

// KHUSUS TESTING LOCAL
router.post("/dev/mark-paid", markOrderPaidDev);

module.exports = router;
