const { verifyQrToken } = require("../services/qrService");

const Order = require("../models/Order");
const TicketPackage = require("../models/TicketPackage");
const Destination = require("../models/Destination");
const Banner = require("../models/Banner");
const OfflineDailySale = require("../models/OfflineDailySale");
const { Op } = require("sequelize");
const User = require("../models/User");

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
    const selectedDate =
      req.query.date || new Date().toISOString().slice(0, 10);

    // Range waktu berdasarkan WIB
    // Contoh selectedDate: 2026-05-22
    const startDate = new Date(`${selectedDate}T00:00:00.000+07:00`);
    const endDate = new Date(`${selectedDate}T23:59:59.999+07:00`);

    // Semua order online yang sudah PAID pada tanggal yang dipilih
    const onlineOrders = await Order.findAll({
      where: {
        paymentStatus: "PAID",
        createdAt: {
          [Op.between]: [startDate, endDate],
        },
      },
      order: [["createdAt", "DESC"]],
    });

    const onlineRevenue = onlineOrders.reduce((sum, order) => {
      return sum + Number(order.total || 0);
    }, 0);

    const onlineTicketsSold = onlineOrders.reduce((sum, order) => {
      return sum + Number(order.qty || 0);
    }, 0);

    // Ambil penjualan offline berdasarkan tanggal yang dipilih
    const offlineSale = await OfflineDailySale.findOne({
      where: {
        salesDate: selectedDate,
      },
    });

    const offlineRevenue = Number(offlineSale?.totalAmount || 0);

    const totalRevenue = onlineRevenue + offlineRevenue;

    // Data ringkasan tambahan
    const totalOrders = await Order.count();

    const todayOrders = onlineOrders.length;

    const usedTickets = await Order.count({
      where: {
        status: "USED",
      },
    });

    const activeTickets = await TicketPackage.count({
      where: { isActive: true },
    });

    const activeDestinations = await Destination.count({
      where: { isActive: true },
    });

    const activeBanners = await Banner.count({
      where: { isActive: true },
    });

    return res.json({
      success: true,
      message: "Dashboard analytics berhasil diambil",
      data: {
        date: selectedDate,

        // data baru yang dibutuhkan FE dashboard
        onlineRevenue,
        offlineRevenue,
        totalRevenue,
        onlineTicketsSold,
        offlineSale,
        onlineOrders,

        // data lama tetap dikirim supaya tidak merusak kebutuhan lain
        totalOrders,
        todayOrders,
        usedTickets,
        activeTickets,
        activeDestinations,
        activeBanners,
      },
    });
  } catch (error) {
    console.error("DASHBOARD ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Gagal mengambil dashboard analytics",
      error: error.message,
    });
  }
};

// get all
// GET /api/admin/orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      order: [["createdAt", "DESC"]],
    });

    return res.json({
      success: true,
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal mengambil semua order",
      error: error.message,
    });
  }
};

// GET /api/admin/users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: {
        exclude: ["password"],
      },
      order: [["createdAt", "DESC"]],
    });

    return res.json({
      success: true,
      message: "Data user berhasil diambil",
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal mengambil data user",
      error: error.message,
    });
  }
};

// DELETE /api/admin/users/:id
exports.deleteUserByAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.id === id) {
      return res.status(400).json({
        success: false,
        message: "Admin tidak bisa menghapus akun sendiri",
      });
    }

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User tidak ditemukan",
      });
    }

    if (user.role === "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Akun admin tidak boleh dihapus dari menu ini",
      });
    }

    // Supaya riwayat order tetap aman jika ada relasi userId
    await Order.update(
      { userId: null },
      {
        where: {
          userId: id,
        },
      },
    );

    await user.destroy();

    return res.json({
      success: true,
      message: "User berhasil dihapus",
      data: {
        deletedUserId: id,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal menghapus user",
      error: error.message,
    });
  }
};
