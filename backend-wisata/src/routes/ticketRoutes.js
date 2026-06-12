// src/routes/ticketRoutes.js

const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const {
  getTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
} = require("../controllers/ticketController");

// PUBLIC
router.get("/", getTickets);
router.get("/:id", getTicketById);

// ADMIN ONLY
router.post("/", protect, adminOnly, createTicket);
router.put("/:id", protect, adminOnly, updateTicket);
router.delete("/:id", protect, adminOnly, deleteTicket);

module.exports = router;
