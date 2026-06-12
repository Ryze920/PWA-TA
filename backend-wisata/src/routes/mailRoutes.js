// src/routes/mailRoutes.js

const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");
const { testMailConnection } = require("../controllers/mailController");

router.get("/test", protect, adminOnly, testMailConnection);

module.exports = router;
