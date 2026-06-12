const Jelajahi = require("../models/Jelajahi");

// GET /api/jelajahi
exports.getAllJelajahi = async (req, res) => {
  try {
    const data = await Jelajahi.findAll({
      where: { isActive: true },
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      message: "Data jelajahi berhasil diambil",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data jelajahi",
      error: error.message,
    });
  }
};

// GET /api/jelajahi/:id
exports.getJelajahiById = async (req, res) => {
  try {
    const item = await Jelajahi.findByPk(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Data jelajahi tidak ditemukan",
      });
    }

    res.json({
      success: true,
      message: "Detail jelajahi berhasil diambil",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil detail jelajahi",
      error: error.message,
    });
  }
};

// POST /api/jelajahi
exports.createJelajahi = async (req, res) => {
  try {
    const item = await Jelajahi.create({
      ...req.body,
      type: "jelajahi",
    });

    res.status(201).json({
      success: true,
      message: "Data jelajahi berhasil dibuat",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal membuat data jelajahi",
      error: error.message,
    });
  }
};

// PUT /api/jelajahi/:id
exports.updateJelajahi = async (req, res) => {
  try {
    const item = await Jelajahi.findByPk(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Data jelajahi tidak ditemukan",
      });
    }

    await item.update(req.body);

    res.json({
      success: true,
      message: "Data jelajahi berhasil diupdate",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal update data jelajahi",
      error: error.message,
    });
  }
};

// DELETE /api/jelajahi/:id
exports.deleteJelajahi = async (req, res) => {
  try {
    const item = await Jelajahi.findByPk(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Data jelajahi tidak ditemukan",
      });
    }

    await item.destroy();

    res.json({
      success: true,
      message: "Data jelajahi berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal hapus data jelajahi",
      error: error.message,
    });
  }
};
