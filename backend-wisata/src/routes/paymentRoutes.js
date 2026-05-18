const express = require("express");
const router = express.Router();
const { optionalProtect } = require("../middleware/authMiddleware");

const {
  createPayment,
  handleMidtransNotification,
} = require("../controllers/paymentController");

router.post("/create", optionalProtect, createPayment);

// PUBLIC WEBHOOK FROM MIDTRANS
router.post("/notification", handleMidtransNotification);

module.exports = router;
