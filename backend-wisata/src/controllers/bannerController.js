const Banner = require("../models/Banner");

const moment = require("moment");

const parseDate = (val) => {
  if (!val) return null;
  if (/^\d{4}-\d{2}-\d{2}/.test(val)) return val;
  const parsed = moment(
    val,
    ["DD MMM YYYY", "dddd, DD MMM YYYY", "D MMMM YYYY"],
    "id",
    true,
  );
  return parsed.isValid() ? parsed.format("YYYY-MM-DD") : null;
};

// GET /api/banners
exports.getBanners = async (req, res) => {
  try {
    const banners = await Banner.findAll({
      where: { isActive: true },
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      message: "Data banner berhasil diambil",
      data: banners,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil banner",
      error: error.message,
    });
  }
};

// GET /api/banners/:id
exports.getBannerById = async (req, res) => {
  try {
    const banner = await Banner.findByPk(req.params.id);

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: "Banner tidak ditemukan",
      });
    }

    res.json({
      success: true,
      message: "Detail banner berhasil diambil",
      data: banner,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil detail banner",
      error: error.message,
    });
  }
};

// POST /api/banners
exports.createBanner = async (req, res) => {
  try {
    const banner = await Banner.create({
      ...req.body,
      type: "banner",
    });

    res.status(201).json({
      success: true,
      message: "Banner berhasil dibuat",
      data: banner,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal membuat banner",
      error: error.message,
    });
  }
};

// PUT /api/banners/:id
exports.updateBanner = async (req, res) => {
  try {
    const banner = await Banner.findByPk(req.params.id);

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: "Banner tidak ditemukan",
      });
    }

    await banner.update(req.body);

    res.json({
      success: true,
      message: "Banner berhasil diupdate",
      data: banner,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal update banner",
      error: error.message,
    });
  }
};

// DELETE /api/banners/:id
exports.deleteBanner = async (req, res) => {
  try {
    const banner = await Banner.findByPk(req.params.id);

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: "Banner tidak ditemukan",
      });
    }

    await banner.destroy();

    res.json({
      success: true,
      message: "Banner berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal hapus banner",
      error: error.message,
    });
  }
};
