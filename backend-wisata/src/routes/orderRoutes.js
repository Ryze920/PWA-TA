const express = require("express");
const router = express.Router();

const { protect, optionalProtect } = require("../middleware/authMiddleware");

const {
  createOrder,
  getMyOrders,
  getOrderById,
  claimGuestOrder,
} = require("../controllers/orderController");

router.post("/", optionalProtect, createOrder);

router.get("/me", protect, getMyOrders);

router.get("/:id", optionalProtect, getOrderById);

router.put("/:id/claim", optionalProtect, claimGuestOrder);

module.exports = router;
