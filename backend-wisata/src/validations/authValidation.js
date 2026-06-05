// src/validations/authValidation.js
const { body } = require("express-validator");

exports.registerValidation = [
  body("name").notEmpty().withMessage("Nama wajib diisi"),

  body("email").isEmail().withMessage("Email tidak valid"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password minimal 6 karakter"),
];

exports.loginValidation = [
  body("email").isEmail().withMessage("Email tidak valid"),

  body("password").notEmpty().withMessage("Password wajib diisi"),
];

exports.forgotPasswordValidation = [
  body("email").isEmail().withMessage("Email tidak valid"),
];

exports.verifyResetOtpValidation = [
  body("email").isEmail().withMessage("Email tidak valid"),

  body("otp")
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP harus 6 digit")
    .isNumeric()
    .withMessage("OTP hanya boleh angka"),
];

// Validasi untuk endpoint reset password dengan token
exports.resetPasswordValidation = [
  body("resetToken").notEmpty().withMessage("Reset token wajib dikirim"),

  body("newPassword")
    .isLength({ min: 6 })
    .withMessage("Password baru minimal 6 karakter"),

  body("confirmPassword")
    .notEmpty()
    .withMessage("Konfirmasi password wajib diisi")
    .custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error("Konfirmasi password tidak cocok");
      }

      return true;
    }),
];
