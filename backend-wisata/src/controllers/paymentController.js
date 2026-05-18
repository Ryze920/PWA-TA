// src/controllers/paymentController.js
const Order = require("../models/Order");
const { generateQrToken, generateQrImage } = require("../services/qrService");
const {
  createSnapTransaction,
  handleNotification,
} = require("../services/paymentService");

exports.createPayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "orderId wajib dikirim",
      });
    }

    const order = await Order.findByPk(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order tidak ditemukan",
      });
    }

    // Kalau order punya userId, hanya pemilik akun itu yang boleh bayar
    // Kalau guest order userId null, boleh dibayar tanpa token
    if (order.userId && (!req.user || order.userId !== req.user.id)) {
      return res.status(403).json({
        success: false,
        message: "Tidak punya akses ke order ini",
      });
    }

    if (order.paymentStatus === "PAID") {
      return res.status(400).json({
        success: false,
        message: "Order sudah dibayar",
      });
    }

    const customer = {
      name: req.user?.name || order.guestName || "Guest WisataKu",
      email: req.user?.email || order.guestEmail || "guest@wisataku.com",
    };

    const payment = await createSnapTransaction(order, customer);

    await order.update({
      midtransOrderId: payment.midtransOrderId,
      snapToken: payment.snapToken,
      snapRedirectUrl: payment.snapRedirectUrl,
      status: "PENDING",
      paymentStatus: "UNPAID",
    });

    res.json({
      success: true,
      message: "Snap token berhasil dibuat",
      data: {
        orderId: order.id,
        midtransOrderId: payment.midtransOrderId,
        snapToken: payment.snapToken,
        snapRedirectUrl: payment.snapRedirectUrl,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal membuat payment",
      error: error.message,
    });
  }
};

// handle notification dari midtrans
exports.handleMidtransNotification = async (req, res) => {
  try {
    const notification = await handleNotification(req.body);

    const midtransOrderId = notification.order_id;
    const transactionStatus = notification.transaction_status;
    const fraudStatus = notification.fraud_status;

    const order = await Order.findOne({
      where: {
        midtransOrderId,
      },
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order tidak ditemukan",
      });
    }

    let newPaymentStatus = order.paymentStatus;
    let newStatus = order.status;

    if (transactionStatus === "capture") {
      if (!fraudStatus || fraudStatus === "accept") {
        newPaymentStatus = "PAID";
        newStatus = "PAID";
      }
    } else if (transactionStatus === "settlement") {
      newPaymentStatus = "PAID";
      newStatus = "PAID";
    } else if (transactionStatus === "pending") {
      newPaymentStatus = "UNPAID";
      newStatus = "PENDING";
    } else if (
      transactionStatus === "deny" ||
      transactionStatus === "cancel" ||
      transactionStatus === "failure"
    ) {
      newPaymentStatus = "FAILED";
      newStatus = "CANCELLED";
    } else if (transactionStatus === "expire") {
      newPaymentStatus = "EXPIRED";
      newStatus = "CANCELLED";
    }

    let qrCodeImage = null;

    if (newPaymentStatus === "PAID" && !order.qrToken) {
      const qrToken = generateQrToken(order.id);
      order.qrToken = qrToken;
      qrCodeImage = await generateQrImage(qrToken);
    }

    await order.update({
      paymentStatus: newPaymentStatus,
      status: newStatus,
      qrToken: order.qrToken,
    });

    res.status(200).json({
      success: true,
      message: "Notification berhasil diproses",
      data: {
        orderId: order.id,
        paymentStatus: order.paymentStatus,
        status: order.status,
        qrGenerated: Boolean(order.qrToken),
        qrCodeImage,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal memproses notification",
      error: error.message,
    });
  }
};
