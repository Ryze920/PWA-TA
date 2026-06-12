// src/middleware/errorMiddleware.js

const multer = require("multer");

exports.errorHandler = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "Ukuran gambar terlalu besar. Maksimal 5 MB.",
      });
    }

    return res.status(400).json({
      success: false,
      message: "Upload gagal",
      error: err.message,
    });
  }

  if (err.message === "Format gambar harus JPG, JPEG, PNG, atau WebP") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Terjadi kesalahan server",
    error: err.message,
  });
};
