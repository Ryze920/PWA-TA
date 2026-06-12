// src/controllers/destinationController.js

const Destination = require("../models/Destination");

// GET /api/destinations
exports.getDestinations = async (req, res) => {
  try {
    const destinations = await Destination.findAll({
      where: { isActive: true },
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      message: "Data destinasi berhasil diambil",
      data: destinations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil destinasi",
      error: error.message,
    });
  }
};

// GET /api/destinations/:id
exports.getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findByPk(req.params.id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destinasi tidak ditemukan",
      });
    }

    res.json({
      success: true,
      message: "Detail destinasi berhasil diambil",
      data: destination,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil detail destinasi",
      error: error.message,
    });
  }
};

// POST /api/destinations
exports.createDestination = async (req, res) => {
  try {
    const destination = await Destination.create({
      ...req.body,
      type: "destination",
    });

    res.status(201).json({
      success: true,
      message: "Destinasi berhasil dibuat",
      data: destination,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal membuat destinasi",
      error: error.message,
    });
  }
};

// PUT /api/destinations/:id
exports.updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findByPk(req.params.id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destinasi tidak ditemukan",
      });
    }

    await destination.update(req.body);

    res.json({
      success: true,
      message: "Destinasi berhasil diupdate",
      data: destination,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal update destinasi",
      error: error.message,
    });
  }
};

// DELETE /api/destinations/:id
exports.deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByPk(req.params.id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destinasi tidak ditemukan",
      });
    }

    await destination.destroy();

    res.json({
      success: true,
      message: "Destinasi berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal hapus destinasi",
      error: error.message,
    });
  }
};
