// src/services/qrService.js
const jwt = require("jsonwebtoken");
const QRCode = require("qrcode");

exports.generateQrToken = (orderId) => {
  return jwt.sign(
    {
      orderId,
      type: "ORDER_QR",
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "30d",
    },
  );
};

exports.generateQrImage = async (qrToken) => {
  return await QRCode.toDataURL(qrToken);
};

exports.verifyQrToken = (qrToken) => {
  return jwt.verify(qrToken, process.env.JWT_SECRET);
};
