const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  subscribe,
  sendTestNotification,
} = require("../controllers/notificationController");

router.post("/subscribe", protect, subscribe);
router.post("/test", protect, sendTestNotification);

module.exports = router;
