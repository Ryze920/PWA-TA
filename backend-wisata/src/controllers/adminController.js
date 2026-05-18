const { verifyQrToken } = require("../services/qrService");

//  Controller untuk admin, khususnya untuk scan QR code tiket saat pengunjung masuk
const Order = require("../models/Order");
const TicketPackage = require("../models/TicketPackage");
const Destination = require("../models/Destination");
const Banner = require("../models/Banner");
const { Op } = require("sequelize");

// POST /api/admin/scan
// POST /api/admin/scan
exports.scanOrderQr = async (req, res) => {
  try {
    const { qrToken } = req.body;

    if (!qrToken) {
      return res.status(400).json({
        success: false,
        message: "QR token wajib dikirim",
      });
    }

    const decoded = verifyQrToken(qrToken);

    if (decoded.type !== "ORDER_QR") {
      return res.status(400).json({
        success: false,
        message: "QR tidak valid",
      });
    }

    const order = await Order.findByPk(decoded.orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order tidak ditemukan",
      });
    }

    // Ambil tanggal hari ini berdasarkan timezone Indonesia
    const getTodayJakarta = () => {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date());
    };

    const today = getTodayJakarta();

    const visitDate =
      typeof order.visitDate === "string"
        ? order.visitDate
        : new Date(order.visitDate).toISOString().slice(0, 10);

    // 1. Kalau sudah pernah dipakai
    if (order.status === "USED") {
      return res.status(400).json({
        success: false,
        message: "Tiket sudah pernah digunakan",
        data: {
          orderId: order.id,
          title: order.title,
          visitDate,
          today,
          status: order.status,
        },
      });
    }

    // 2. Kalau sudah lewat dari tanggal kunjungan, tiket hangus
    if (today > visitDate) {
      order.status = "CANCELLED";
      await order.save();

      return res.status(400).json({
        success: false,
        message: "TIKET HANGUS. Tanggal kunjungan sudah lewat.",
        data: {
          orderId: order.id,
          title: order.title,
          visitDate,
          today,
          status: order.status,
        },
      });
    }

    // 3. Tiket harus sudah dibayar
    if (order.status !== "PAID" || order.paymentStatus !== "PAID") {
      return res.status(400).json({
        success: false,
        message: "Tiket belum dibayar atau tidak aktif",
        data: {
          orderId: order.id,
          title: order.title,
          visitDate,
          today,
          status: order.status,
          paymentStatus: order.paymentStatus,
        },
      });
    }

    // 4. Jika hari ini sebelum / sama dengan tanggal kunjungan, tiket valid
    // today <= visitDate
    order.status = "USED";
    await order.save();

    return res.json({
      success: true,
      message: "IZINKAN MASUK",
      data: {
        orderId: order.id,
        title: order.title,
        qty: order.qty,
        visitDate,
        visitTime: order.visitTime,
        today,
        status: order.status,
      },
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "QR token tidak valid atau kadaluarsa",
      error: error.message,
    });
  }
};

exports.dashboard = async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);

    const totalOrders = await Order.count();

    const todayOrders = await Order.count({
      where: {
        createdAt: {
          [Op.gte]: new Date(`${today}T00:00:00.000Z`),
          [Op.lte]: new Date(`${today}T23:59:59.999Z`),
        },
      },
    });

    const usedTickets = await Order.count({
      where: {
        status: "USED",
      },
    });

    const paidOrders = await Order.findAll({
      where: {
        paymentStatus: "PAID",
      },
      attributes: ["total"],
    });

    const totalRevenue = paidOrders.reduce((sum, order) => {
      return sum + order.total;
    }, 0);

    const activeTickets = await TicketPackage.count({
      where: { isActive: true },
    });

    const activeDestinations = await Destination.count({
      where: { isActive: true },
    });

    const activeBanners = await Banner.count({
      where: { isActive: true },
    });

    res.json({
      success: true,
      message: "Dashboard analytics berhasil diambil",
      data: {
        totalOrders,
        todayOrders,
        usedTickets,
        totalRevenue,
        activeTickets,
        activeDestinations,
        activeBanners,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil dashboard analytics",
      error: error.message,
    });
  }
};
