// src/routes/authRoutes.js
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getProfile,
  forgotPassword,
  verifyResetOtp,
  resetPassword,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const {
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  verifyResetOtpValidation,
  resetPasswordValidation,
} = require("../validations/authValidation");

const { validate } = require("../middleware/validateMiddleware");

// REGISTER
router.post("/register", registerValidation, validate, register);

// LOGIN
router.post("/login", loginValidation, validate, login);

// PROFILE
router.get("/me", protect, getProfile);

// FORGOT PASSWORD - SEND OTP
router.post(
  "/forgot-password",
  forgotPasswordValidation,
  validate,
  forgotPassword,
);

// VERIFY OTP
router.post(
  "/verify-reset-otp",
  verifyResetOtpValidation,
  validate,
  verifyResetOtp,
);

// RESET PASSWORD
router.post(
  "/reset-password",
  resetPasswordValidation,
  validate,
  resetPassword,
);

module.exports = router;
