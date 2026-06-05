// src/controllers/orderController.js

const { v4: uuidv4 } = require("uuid");

const Order = require("../models/Order");
const TicketPackage = require("../models/TicketPackage");
const Destination = require("../models/Destination");
const Banner = require("../models/Banner");
const { sendGuestTicketEmail } = require("../services/emailService");

const { generateQrToken, generateQrImage } = require("../services/qrService");

const getReferenceModel = (refType) => {
  if (refType === "ticket") return TicketPackage;
  if (refType === "destination") return Destination;
  if (refType === "banner") return Banner;
  return null;
};

const normalizeRefType = (value) => {
  if (!value) return null;
  return String(value).toLowerCase();
};

const getClaimTokenFromReq = (req) => {
  return (
    req.headers["x-claim-token"] ||
    req.query.claimToken ||
    req.body?.claimToken ||
    null
  );
};

const canAccessOrder = (req, order) => {
  const isOwner = req.user && order.userId === req.user.id;
  const isAdmin = req.user && req.user.role === "ADMIN";

  if (isOwner || isAdmin) return true;

  const claimToken = getClaimTokenFromReq(req);

  const isGuestWithClaimToken =
    !order.userId && order.claimToken && claimToken === order.claimToken;

  return isGuestWithClaimToken;
};

// POST /api/orders
exports.createOrder = async (req, res) => {
  try {
    const refType = normalizeRefType(req.body.refType);
    const { refId, qty, visitDate, visitTime } = req.body;

    if (!refType || !refId || !visitDate) {
      return res.status(400).json({
        success: false,
        message: "refType, refId, dan visitDate wajib diisi",
      });
    }

    const Model = getReferenceModel(refType);

    if (!Model) {
      return res.status(400).json({
        success: false,
        message: "Tipe pesanan tidak valid",
      });
    }

    const item = await Model.findByPk(refId);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item tidak ditemukan",
      });
    }

    const quantity = Number(qty || 1);
    const total = Number(item.price || 0) * quantity;
    const isGuest = !req.user;

    const order = await Order.create({
      userId: req.user ? req.user.id : null,

      refId,
      refType,

      title: item.title || item.name,
      location: item.location || item.lokasi || null,
      price: Number(item.price || 0),
      qty: quantity,
      total,

      visitDate,
      visitTime: visitTime || null,

      status: "PENDING",
      paymentStatus: "UNPAID",

      inclusions:
        item.facilities && item.facilities.length > 0
          ? item.facilities
          : item.route || item.tags || [],

      image: item.image || null,

      guestName: null,
      guestEmail: null,
      guestPhone: null,
      claimStatus: isGuest ? "UNCLAIMED" : "CLAIMED",
      claimToken: isGuest ? uuidv4() : null,

      // QR belum dibuat sebelum pembayaran PAID
      qrToken: null,
    });

    return res.status(201).json({
      success: true,
      message: "Order berhasil dibuat",
      data: {
        order,
        claimToken: order.claimToken,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal membuat order",
      error: error.message,
    });
  }
};

// GET /api/orders/me
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: {
        userId: req.user.id,
        paymentStatus: "PAID",
      },
      order: [["createdAt", "DESC"]],
    });

    return res.json({
      success: true,
      message: "Riwayat pesanan berhasil diambil",
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal mengambil riwayat pesanan",
      error: error.message,
    });
  }
};

// GET /api/orders/:id
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order tidak ditemukan",
      });
    }

    if (!canAccessOrder(req, order)) {
      return res.status(403).json({
        success: false,
        message: "Tidak punya akses ke order ini",
      });
    }

    return res.json({
      success: true,
      message: "Detail order berhasil diambil",
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal mengambil detail order",
      error: error.message,
    });
  }
};

// GET /api/orders/:id/ticket
exports.getOrderTicket = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order tidak ditemukan",
      });
    }

    if (!canAccessOrder(req, order)) {
      return res.status(403).json({
        success: false,
        message: "Tidak punya akses ke tiket ini",
      });
    }

    if (order.paymentStatus !== "PAID") {
      return res.status(400).json({
        success: false,
        message:
          "Tiket belum bisa ditampilkan karena pembayaran belum berhasil",
        data: {
          orderId: order.id,
          status: order.status,
          paymentStatus: order.paymentStatus,
        },
      });
    }

    if (!order.qrToken) {
      order.qrToken = generateQrToken(order.id);
      await order.save();
    }

    const qrCodeImage = await generateQrImage(order.qrToken);

    return res.json({
      success: true,
      message: "Tiket berhasil diambil",
      data: {
        order,
        qrToken: order.qrToken,
        qrCodeImage,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal mengambil tiket",
      error: error.message,
    });
  }
};

// PUT /api/orders/:id/claim
exports.claimGuestOrder = async (req, res) => {
  try {
    const { guestName, guestEmail, guestPhone, claimToken } = req.body;

    if (!guestName || !guestEmail || !claimToken) {
      return res.status(400).json({
        success: false,
        message: "Nama, email, dan claimToken wajib diisi",
      });
    }

    const order = await Order.findByPk(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order tidak ditemukan",
      });
    }

    if (order.userId) {
      return res.status(400).json({
        success: false,
        message: "Order ini milik user login, bukan guest order",
      });
    }

    if (order.claimToken !== claimToken) {
      return res.status(403).json({
        success: false,
        message: "Claim token tidak valid",
      });
    }

    if (order.paymentStatus !== "PAID" || order.status !== "PAID") {
      return res.status(400).json({
        success: false,
        message: "Order belum dibayar",
        data: {
          orderId: order.id,
          status: order.status,
          paymentStatus: order.paymentStatus,
        },
      });
    }

    await order.update({
      guestName,
      guestEmail: guestEmail.toLowerCase(),
      guestPhone: guestPhone || null,
      claimStatus: "CLAIMED",
    });

    if (!order.qrToken) {
      order.qrToken = generateQrToken(order.id);
      await order.save();
    }

    const qrCodeImage = await generateQrImage(order.qrToken);

    await sendGuestTicketEmail({
      to: order.guestEmail,
      guestName: order.guestName,
      order,
      qrCodeImage,
    });

    return res.json({
      success: true,
      message:
        "Data guest berhasil disimpan dan QR tiket berhasil dikirim ke email",
      data: {
        order,
        qrCodeImage,
        emailSentTo: order.guestEmail,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal melengkapi data tiket atau mengirim email",
      error: error.message,
    });
  }
};
