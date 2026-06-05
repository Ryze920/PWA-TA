// src/controllers/mailController.js

const {
  verifyMailConnection,
  sendGuestTicketEmail,
} = require("../services/emailService");

exports.testMailConnection = async (req, res) => {
  try {
    await verifyMailConnection();

    return res.json({
      success: true,
      message: "Koneksi email berhasil",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Koneksi email gagal",
      error: error.message,
    });
  }
};
