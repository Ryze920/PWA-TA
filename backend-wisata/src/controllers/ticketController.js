// src/controllers/ticketController.js
const TicketPackage = require("../models/TicketPackage");

// GET /api/tickets
exports.getTickets = async (req, res) => {
  try {
    const tickets = await TicketPackage.findAll({
      where: { isActive: true },
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      message: "Data tiket berhasil diambil",
      data: tickets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil tiket",
      error: error.message,
    });
  }
};

// GET /api/tickets/:id
exports.getTicketById = async (req, res) => {
  try {
    const ticket = await TicketPackage.findByPk(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Tiket tidak ditemukan",
      });
    }

    res.json({
      success: true,
      message: "Detail tiket berhasil diambil",
      data: ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil detail tiket",
      error: error.message,
    });
  }
};

// POST /api/tickets
exports.createTicket = async (req, res) => {
  try {
    const { title, location, price, facilities, description, image } = req.body;

    const ticket = await TicketPackage.create({
      type: "ticket",
      title,
      location,
      price,
      facilities,
      description,
      image,
    });

    res.status(201).json({
      success: true,
      message: "Tiket berhasil dibuat",
      data: ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal membuat tiket",
      error: error.message,
    });
  }
};

// PUT /api/tickets/:id
exports.updateTicket = async (req, res) => {
  try {
    const ticket = await TicketPackage.findByPk(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Tiket tidak ditemukan",
      });
    }

    await ticket.update(req.body);

    res.json({
      success: true,
      message: "Tiket berhasil diupdate",
      data: ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal update tiket",
      error: error.message,
    });
  }
};

// DELETE /api/tickets/:id
exports.deleteTicket = async (req, res) => {
  try {
    const ticket = await TicketPackage.findByPk(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Tiket tidak ditemukan",
      });
    }

    await ticket.destroy();

    res.json({
      success: true,
      message: "Tiket berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal hapus tiket",
      error: error.message,
    });
  }
};
