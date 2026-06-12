// src/controllers/uploadController.js

const { processImage } = require("../services/imageService");
// src/controllers/uploadController.js

exports.uploadImage = async (req, res) => {
  try {
    const { folder } = req.params;

    const allowedFolders = [
      "tickets",
      "destinations",
      "banners",
      "avatars",
      "jelajahi",
    ];

    if (!allowedFolders.includes(folder)) {
      return res.status(400).json({
        success: false,
        message: "Folder upload tidak valid",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File gambar wajib diupload",
      });
    }

    const image = await processImage(req.file, folder);

    return res.status(201).json({
      success: true,
      message: "Gambar berhasil diupload dan dioptimasi",
      data: image,
    });
  } catch (error) {
    console.error("UPLOAD IMAGE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Gagal upload gambar",
      error: error.message,
    });
  }
};
