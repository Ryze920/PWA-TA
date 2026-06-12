// src/controllers/reportController.js

const ExcelJS = require("exceljs");
const { Op } = require("sequelize");

const Order = require("../models/Order");
const OfflineDailySale = require("../models/OfflineDailySale");

const getDateRange = (type, date) => {
  const selected = new Date(`${date}T00:00:00.000Z`);

  if (type === "weekly") {
    const day = selected.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;

    const start = new Date(selected);
    start.setDate(selected.getDate() + diffToMonday);

    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    end.setHours(23, 59, 59, 999);

    return { start, end };
  }

  const start = new Date(`${date}T00:00:00.000Z`);
  const end = new Date(`${date}T23:59:59.999Z`);

  return { start, end };
};

exports.exportSalesReport = async (req, res) => {
  try {
    const type = req.query.type || "daily";
    const date = req.query.date || new Date().toISOString().slice(0, 10);

    const { start, end } = getDateRange(type, date);

    const onlineOrders = await Order.findAll({
      where: {
        paymentStatus: "PAID",
        createdAt: {
          [Op.between]: [start, end],
        },
      },
      order: [["createdAt", "DESC"]],
    });

    const startDateOnly = start.toISOString().slice(0, 10);
    const endDateOnly = end.toISOString().slice(0, 10);

    const offlineSales = await OfflineDailySale.findAll({
      where: {
        salesDate: {
          [Op.between]: [startDateOnly, endDateOnly],
        },
      },
      order: [["salesDate", "DESC"]],
    });

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Laporan Penjualan");

    sheet.columns = [
      { header: "Tanggal", key: "date", width: 15 },
      { header: "Sumber", key: "source", width: 15 },
      { header: "ID / Ref", key: "ref", width: 38 },
      { header: "Item", key: "item", width: 30 },
      { header: "Qty", key: "qty", width: 10 },
      { header: "Cash", key: "cash", width: 15 },
      { header: "QRIS", key: "qris", width: 15 },
      { header: "Transfer", key: "transfer", width: 15 },
      { header: "Lainnya", key: "other", width: 15 },
      { header: "Total", key: "total", width: 18 },
      { header: "Status", key: "status", width: 15 },
      { header: "Catatan", key: "note", width: 30 },
    ];

    onlineOrders.forEach((order) => {
      sheet.addRow({
        date: order.createdAt.toISOString().slice(0, 10),
        source: "ONLINE",
        ref: order.id,
        item: order.title,
        qty: order.qty,
        cash: 0,
        qris: 0,
        transfer: 0,
        other: 0,
        total: order.total,
        status: order.paymentStatus,
        note: "Transaksi online / Midtrans",
      });
    });

    offlineSales.forEach((sale) => {
      sheet.addRow({
        date: sale.salesDate,
        source: "OFFLINE",
        ref: sale.id,
        item: "Total Penjualan Offline Harian",
        qty: "-",
        cash: sale.cashAmount,
        qris: sale.qrisAmount,
        transfer: sale.transferAmount,
        other: sale.otherAmount,
        total: sale.totalAmount,
        status: "MANUAL",
        note: sale.note || "-",
      });
    });

    sheet.getRow(1).font = { bold: true };

    const filename =
      type === "weekly"
        ? `Laporan-Mingguan-${date}.xlsx`
        : `Laporan-Harian-${date}.xlsx`;

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );

    res.setHeader("Content-Disposition", `attachment; filename=${filename}`);

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal export laporan",
      error: error.message,
    });
  }
};
