// src/routes/adminRoutes.js
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");
const {
  scanOrderQr,
  dashboard,
  getAllOrders,
  getAllUsers,
  deleteUserByAdmin,
} = require("../controllers/adminController");
// DASHBOARD
router.get("/dashboard", protect, adminOnly, dashboard);
// SCAN QR CODE ORDER
router.post("/scan", protect, adminOnly, scanOrderQr);
// GET ALL ORDERS
router.get("/orders", protect, adminOnly, getAllOrders);
// GET ALL USERS
router.get("/users", protect, adminOnly, getAllUsers);
router.delete("/users/:id", protect, adminOnly, deleteUserByAdmin);

module.exports = router;
