// src/routes/uploadRoutes.js
const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const { uploadImage } = require("../controllers/uploadController");

router.post(
  "/:folder",
  protect,
  adminOnly,
  upload.single("image"),
  uploadImage,
);

module.exports = router;
