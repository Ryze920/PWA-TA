// src/controllers/authController.js
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const PasswordResetOtp = require("../models/PasswordResetOtp");

const { sendPasswordResetOtpEmail } = require("../services/emailService");
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      role: user.role,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );
};

const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const OTP_EXPIRE_MINUTES = 10;
const MAX_OTP_ATTEMPTS = 5;

// @route   POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, password } = req.body;

    const email = req.body.email.toLowerCase();

    // Cek email
    const userExists = await User.findOne({
      where: { email },
    });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "Email sudah terdaftar",
      });
    }

    // HASH
    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);

    // CREATE USER
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "USER",
    });

    res.status(201).json({
      success: true,
      message: "Registrasi berhasil",
      token: generateToken(user),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// @route   POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const password = req.body.password;
    const email = req.body.email.toLowerCase();

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Email atau password salah",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Email atau password salah",
      });
    }

    res.json({
      success: true,
      message: "Login berhasil",
      token: generateToken(user),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// @route   GET /api/auth/me
exports.getProfile = async (req, res) => {
  try {
    res.json(req.user);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// POST /api/auth/forgot-password
exports.forgotPassword = async (req, res) => {
  try {
    const email = String(req.body.email || "").toLowerCase();

    const user = await User.findOne({
      where: { email },
    });

    // Response dibuat tetap aman supaya tidak membocorkan email terdaftar atau tidak
    if (!user) {
      return res.json({
        success: true,
        message:
          "Jika email terdaftar, kode OTP akan dikirim ke email tersebut",
      });
    }

    // Matikan OTP lama yang belum dipakai
    await PasswordResetOtp.update(
      {
        consumedAt: new Date(),
      },
      {
        where: {
          userId: user.id,
          consumedAt: null,
        },
      },
    );

    const otp = generateOtp();
    const otpHash = await bcrypt.hash(otp, 10);

    const expiresAt = new Date(Date.now() + OTP_EXPIRE_MINUTES * 60 * 1000);

    await PasswordResetOtp.create({
      userId: user.id,
      email: user.email,
      otpHash,
      expiresAt,
      attempts: 0,
    });

    await sendPasswordResetOtpEmail({
      to: user.email,
      name: user.name,
      otp,
    });

    if (process.env.NODE_ENV !== "production") {
      console.log(`[DEV OTP RESET] ${user.email}: ${otp}`);
    }

    return res.json({
      success: true,
      message: "Jika email terdaftar, kode OTP akan dikirim ke email tersebut",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal mengirim OTP reset password",
      error: error.message,
    });
  }
};

// POST /api/auth/verify-reset-otp
exports.verifyResetOtp = async (req, res) => {
  try {
    const email = String(req.body.email || "").toLowerCase();
    const { otp } = req.body;

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "OTP tidak valid atau sudah kadaluarsa",
      });
    }

    const otpRecord = await PasswordResetOtp.findOne({
      where: {
        userId: user.id,
        email,
        consumedAt: null,
      },
      order: [["createdAt", "DESC"]],
    });

    if (!otpRecord) {
      return res.status(400).json({
        success: false,
        message: "OTP tidak valid atau sudah kadaluarsa",
      });
    }

    if (new Date() > new Date(otpRecord.expiresAt)) {
      await otpRecord.update({
        consumedAt: new Date(),
      });

      return res.status(400).json({
        success: false,
        message: "OTP sudah kadaluarsa",
      });
    }

    if (otpRecord.attempts >= MAX_OTP_ATTEMPTS) {
      await otpRecord.update({
        consumedAt: new Date(),
      });

      return res.status(429).json({
        success: false,
        message: "Terlalu banyak percobaan OTP. Silakan minta OTP baru.",
      });
    }

    const isMatch = await bcrypt.compare(String(otp), otpRecord.otpHash);

    if (!isMatch) {
      await otpRecord.increment("attempts");

      return res.status(400).json({
        success: false,
        message: "OTP salah",
      });
    }

    const resetToken = jwt.sign(
      {
        id: user.id,
        email: user.email,
        otpId: otpRecord.id,
        purpose: "PASSWORD_RESET",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "10m",
      },
    );

    return res.json({
      success: true,
      message: "OTP valid",
      data: {
        resetToken,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal verifikasi OTP",
      error: error.message,
    });
  }
};

// POST /api/auth/reset-password
exports.resetPassword = async (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;

    let decoded;

    try {
      decoded = jwt.verify(resetToken, process.env.JWT_SECRET);
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Reset token tidak valid atau sudah kadaluarsa",
      });
    }

    if (decoded.purpose !== "PASSWORD_RESET") {
      return res.status(401).json({
        success: false,
        message: "Reset token tidak valid",
      });
    }

    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User tidak ditemukan",
      });
    }

    const otpRecord = await PasswordResetOtp.findByPk(decoded.otpId);

    if (!otpRecord || otpRecord.consumedAt) {
      return res.status(400).json({
        success: false,
        message: "OTP sudah digunakan atau tidak valid",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await user.update({
      password: hashedPassword,
    });

    await otpRecord.update({
      consumedAt: new Date(),
    });

    return res.json({
      success: true,
      message: "Password berhasil diubah. Silakan login dengan password baru.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal reset password",
      error: error.message,
    });
  }
};
