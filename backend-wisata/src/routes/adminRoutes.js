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

router.get("/dashboard", protect, adminOnly, dashboard);

router.post("/scan", protect, adminOnly, scanOrderQr);

router.get("/orders", protect, adminOnly, getAllOrders);

router.get("/users", protect, adminOnly, getAllUsers);
router.delete("/users/:id", protect, adminOnly, deleteUserByAdmin);

module.exports = router;
