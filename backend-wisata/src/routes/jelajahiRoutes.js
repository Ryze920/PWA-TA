const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const {
  getAllJelajahi,
  getJelajahiById,
  createJelajahi,
  updateJelajahi,
  deleteJelajahi,
} = require("../controllers/jelajahiController");

// PUBLIC
router.get("/", getAllJelajahi);
router.get("/:id", getJelajahiById);

// ADMIN ONLY
router.post("/", protect, adminOnly, createJelajahi);
router.put("/:id", protect, adminOnly, updateJelajahi);
router.delete("/:id", protect, adminOnly, deleteJelajahi);

module.exports = router;
