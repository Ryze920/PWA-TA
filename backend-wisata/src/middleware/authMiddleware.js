// src/middleware/authMiddleware.js

const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  let token;

  // CHECK HEADER
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // AMBIL TOKEN
      token = req.headers.authorization.split(" ")[1];

      // VERIFY TOKEN
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // CARI USER
      const user = await User.findByPk(decoded.id, {
        attributes: {
          exclude: ["password"],
        },
      });

      // USER TIDAK ADA
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "User tidak ditemukan",
        });
      }

      // SIMPAN USER
      req.user = user;

      return next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Token tidak valid atau kadaluarsa",
      });
    }
  }

  // TOKEN TIDAK ADA
  return res.status(401).json({
    success: false,
    message: "Token tidak ditemukan",
  });
};

// ADMIN ONLY
exports.adminOnly = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({
      success: false,
      message: "Akses admin ditolak",
    });
  }

  next();
};

// OPTIONAL PROTECT (UNTUK ROUTE YANG BISA DIAKSES PUBLIC ATAU PRIVATE)
exports.optionalProtect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await User.findByPk(decoded.id, {
        attributes: { exclude: ["password"] },
      });

      if (user) {
        req.user = user;
      }
    }

    next();
  } catch (error) {
    req.user = null;
    next();
  }
};
