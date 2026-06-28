// src/controllers/offlineSaleController.js

const OfflineDailySale = require("../models/OfflineDailySale");

const countTotal = (body) => {
  return (
    Number(body.cashAmount || 0) +
    Number(body.qrisAmount || 0) +
    Number(body.transferAmount || 0) +
    Number(body.otherAmount || 0)
  );
};

// GET /api/offline-sales
exports.getOfflineSales = async (req, res) => {
  try {
    const sales = await OfflineDailySale.findAll({
      order: [["salesDate", "DESC"]],
    });

    res.json({
      success: true,
      message: "Data penjualan offline berhasil diambil",
      data: sales,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil penjualan offline",
      error: error.message,
    });
  }
};

// POST /api/offline-sales
exports.createOfflineSale = async (req, res) => {
  try {
    const {
      salesDate,
      cashAmount,
      qrisAmount,
      transferAmount,
      otherAmount,
      note,
    } = req.body;

    if (!salesDate) {
      return res.status(400).json({
        success: false,
        message: "Tanggal penjualan wajib diisi",
      });
    }

    const exists = await OfflineDailySale.findOne({
      where: { salesDate },
    });

    if (exists) {
      return res.status(409).json({
        success: false,
        message:
          "Data offline untuk tanggal ini sudah ada. Silakan edit data lama, bukan membuat baru.",
      });
    }

    const totalAmount = countTotal(req.body);

    const sale = await OfflineDailySale.create({
      salesDate,
      cashAmount: Number(cashAmount || 0),
      qrisAmount: Number(qrisAmount || 0),
      transferAmount: Number(transferAmount || 0),
      otherAmount: Number(otherAmount || 0),
      totalAmount,
      note,
      createdBy: req.user?.id || null,
    });

    res.status(201).json({
      success: true,
      message: "Penjualan offline berhasil ditambahkan",
      data: sale,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal menambahkan penjualan offline",
      error: error.message,
    });
  }
};

// PUT /api/offline-sales/:id
exports.updateOfflineSale = async (req, res) => {
  try {
    const sale = await OfflineDailySale.findByPk(req.params.id);

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: "Data penjualan offline tidak ditemukan",
      });
    }

    const newSalesDate = req.body.salesDate || sale.salesDate;

    // Cek supaya tanggal baru tidak bentrok dengan data lain
    if (newSalesDate !== sale.salesDate) {
      const exists = await OfflineDailySale.findOne({
        where: {
          salesDate: newSalesDate,
        },
      });

      if (exists) {
        return res.status(409).json({
          success: false,
          message:
            "Tanggal tersebut sudah memiliki data offline. Pilih tanggal lain atau edit data pada tanggal tersebut.",
        });
      }
    }

    const cashAmount = Number(req.body.cashAmount || 0);
    const qrisAmount = Number(req.body.qrisAmount || 0);
    const transferAmount = Number(req.body.transferAmount || 0);
    const otherAmount = Number(req.body.otherAmount || 0);

    const totalAmount = cashAmount + qrisAmount + transferAmount + otherAmount;

    await sale.update({
      salesDate: newSalesDate,
      cashAmount,
      qrisAmount,
      transferAmount,
      otherAmount,
      totalAmount,
      note: req.body.note,
    });

    return res.json({
      success: true,
      message: "Penjualan offline berhasil diperbarui",
      data: sale,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal update penjualan offline",
      error: error.message,
    });
  }
};

// DELETE /api/offline-sales/:id
exports.deleteOfflineSale = async (req, res) => {
  try {
    const sale = await OfflineDailySale.findByPk(req.params.id);

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: "Data penjualan offline tidak ditemukan",
      });
    }

    await sale.destroy();

    return res.json({
      success: true,
      message: "Penjualan offline berhasil dihapus",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Gagal menghapus penjualan offline",
      error: error.message,
    });
  }
};
