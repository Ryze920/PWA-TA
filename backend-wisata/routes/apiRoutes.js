const express = require("express");
const router = express.Router();
const ticketController = require("../controllers/ticketController");
const adminController = require("../controllers/adminController");

// URL untuk Wisatawan (PWA)
// POST: http://localhost:5000/api/order
router.post("/order", ticketController.orderTicket);

// URL untuk Admin (Scan QR)
// POST: http://localhost:5000/api/scan
router.post("/scan", adminController.validateTicket);

module.exports = router;
