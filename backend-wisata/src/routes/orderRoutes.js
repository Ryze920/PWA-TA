// routes/orderRoutes.js
const express = require("express");
const router = express.Router();

const { protect, optionalProtect } = require("../middleware/authMiddleware");

const {
  createOrder,
  getMyOrders,
  getOrderById,
  claimGuestOrder,
  getOrderTicket,
} = require("../controllers/orderController");
// CREATE ORDER
router.post("/", optionalProtect, createOrder);
// GET MY ORDERS
router.get("/me", protect, getMyOrders);

// GET ORDER BY ID
router.get("/:id", optionalProtect, getOrderById);

// GET ORDER TICKET
router.get("/:id/ticket", optionalProtect, getOrderTicket);

// CLAIM GUEST ORDER
router.put("/:id/claim", optionalProtect, claimGuestOrder);

module.exports = router;
