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
    console.log("===== MIDTRANS WEBHOOK MASUK =====");
    console.log(req.body);

    const notification = await handleNotification(req.body);

    console.log("===== MIDTRANS VERIFIED NOTIFICATION =====");
    console.log(notification);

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

// KHUSUS DEVELOPMENT / TESTING LOKAL
exports.markOrderPaidDev = async (req, res) => {
  try {
    if (process.env.NODE_ENV === "production") {
      return res.status(403).json({
        success: false,
        message: "Endpoint ini hanya untuk development",
      });
    }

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

    if (!order.qrToken) {
      order.qrToken = generateQrToken(order.id);
    }

    order.status = "PAID";
    order.paymentStatus = "PAID";

    await order.save();

    const qrCodeImage = await generateQrImage(order.qrToken);

    return res.json({
      success: true,
      message: "Order berhasil ditandai PAID untuk testing",
      data: {
        order,
        qrToken: order.qrToken,
        qrCodeImage,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal mark paid",
      error: error.message,
    });
  }
};

const { getTransactionStatus } = require("../services/paymentService");

const applyMidtransStatusToOrder = async (
  order,
  transactionStatus,
  fraudStatus,
) => {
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

  if (newPaymentStatus === "PAID" && !order.qrToken) {
    order.qrToken = generateQrToken(order.id);
  }

  await order.update({
    paymentStatus: newPaymentStatus,
    status: newStatus,
    qrToken: order.qrToken,
  });

  return order;
};

exports.syncPaymentStatus = async (req, res) => {
  try {
    const { orderId } = req.body || {};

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

    if (!order.midtransOrderId) {
      return res.status(400).json({
        success: false,
        message: "Order belum memiliki midtransOrderId",
      });
    }

    const status = await getTransactionStatus(order.midtransOrderId);

    await applyMidtransStatusToOrder(
      order,
      status.transaction_status,
      status.fraud_status,
    );

    let qrCodeImage = null;

    if (order.qrToken) {
      qrCodeImage = await generateQrImage(order.qrToken);
    }

    return res.json({
      success: true,
      message: "Status payment berhasil disinkronkan dari Midtrans",
      data: {
        order,
        midtransStatus: status.transaction_status,
        paymentStatus: order.paymentStatus,
        status: order.status,
        qrCodeImage,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal sync status payment",
      error: error.message,
    });
  }
};
