// src/routes/authRoutes.js
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const {
  registerValidation,
  loginValidation,
} = require("../validations/authValidation");

// REGISTER
router.post("/register", registerValidation, register);

// LOGIN
router.post("/login", loginValidation, login);

// PROFILE
router.get("/me", protect, getProfile);

module.exports = router;
