const Order = require("../models/Order");
const TicketPackage = require("../models/TicketPackage");
const Destination = require("../models/Destination");
const Banner = require("../models/Banner");

const { generateQrToken, generateQrImage } = require("../services/qrService");

const getReferenceModel = (refType) => {
  if (refType === "ticket") return TicketPackage;
  if (refType === "destination") return Destination;
  if (refType === "banner") return Banner;
  return null;
};

// POST /api/orders
exports.createOrder = async (req, res) => {
  try {
    const { refType, refId, qty, visitDate, visitTime } = req.body;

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

    const quantity = qty || 1;
    const total = item.price * quantity;

    const order = await Order.create({
      userId: req.user ? req.user.id : null,

      refId,
      refType,

      title: item.title || item.name,
      location: item.location,
      price: item.price,
      qty: quantity,
      total,

      visitDate,
      visitTime,

      status: "PENDING",
      paymentStatus: "UNPAID",

      inclusions: item.facilities || item.tags || [],
      image: item.image,

      guestName: null,
      guestEmail: null,
      guestPhone: null,
      claimStatus: "UNCLAIMED",

      qrToken: null,
    });

    const qrToken = generateQrToken(order.id);
    const qrCodeImage = await generateQrImage(qrToken);

    order.qrToken = qrToken;
    await order.save();

    res.status(201).json({
      success: true,
      message: "Order berhasil dibuat",
      data: {
        order,
      },
    });
  } catch (error) {
    res.status(500).json({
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
      },
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      message: "Riwayat pesanan berhasil diambil",
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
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

    const isOwner = req.user && order.userId === req.user.id;
    const isAdmin = req.user && req.user.role === "ADMIN";
    const isGuestOrder = !order.userId;

    if (!isOwner && !isAdmin && !isGuestOrder) {
      return res.status(403).json({
        success: false,
        message: "Tidak punya akses ke order ini",
      });
    }

    res.json({
      success: true,
      message: "Detail order berhasil diambil",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil detail order",
      error: error.message,
    });
  }
};

// PUT /api/orders/:id/claim
exports.claimGuestOrder = async (req, res) => {
  try {
    const { guestName, guestEmail, guestPhone } = req.body;

    if (!guestName || !guestEmail) {
      return res.status(400).json({
        success: false,
        message: "Nama dan email wajib diisi",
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

    if (order.paymentStatus !== "PAID") {
      return res.status(400).json({
        success: false,
        message: "Order belum dibayar",
      });
    }

    if (order.claimStatus === "CLAIMED") {
      return res.status(400).json({
        success: false,
        message: "Order sudah pernah diklaim",
      });
    }

    await order.update({
      guestName,
      guestEmail: guestEmail.toLowerCase(),
      guestPhone: guestPhone || null,
      claimStatus: "CLAIMED",
    });

    res.json({
      success: true,
      message: "Data tiket berhasil dilengkapi",
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal melengkapi data tiket",
      error: error.message,
    });
  }
};
