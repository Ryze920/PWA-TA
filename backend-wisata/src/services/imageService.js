// src/services/imageService.js

const sharp = require("sharp");
const fs = require("fs");
const fsPromises = require("fs/promises");
const path = require("path");

const sizes = {
  sm: 400,
  md: 800,
  lg: 1200,
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const safeDeleteFile = async (filePath) => {
  if (!filePath) return;

  // Coba hapus beberapa kali karena Windows kadang masih lock file
  for (let i = 0; i < 5; i++) {
    try {
      if (fs.existsSync(filePath)) {
        await fsPromises.unlink(filePath);
      }
      return;
    } catch (error) {
      // EPERM / EBUSY biasanya karena file masih dipakai sementara
      if (error.code === "EPERM" || error.code === "EBUSY") {
        await wait(300);
        continue;
      }

      console.warn("Gagal hapus file temp:", error.message);
      return;
    }
  }

  console.warn(
    "File temp belum bisa dihapus, akan dibiarkan sementara:",
    filePath,
  );
};

exports.processImage = async (file, folder) => {
  if (!file) {
    throw new Error("File gambar tidak ditemukan");
  }

  const allowedFolders = [
    "tickets",
    "destinations",
    "banners",
    "avatars",
    "jelajahi",
  ];

  if (!allowedFolders.includes(folder)) {
    throw new Error("Folder upload tidak valid");
  }

  const inputPath = file.path;
  const baseName = path.parse(file.filename).name;

  const targetDir = path.join(__dirname, "..", "uploads", folder);

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const imageResult = {
    alt: file.originalname,
    webp: {},
    jpeg: {},
  };

  try {
    // Baca file ke buffer dulu agar Sharp tidak terus mengunci file asli
    const inputBuffer = await fsPromises.readFile(inputPath);

    for (const [key, width] of Object.entries(sizes)) {
      const webpFilename = `${baseName}-${key}.webp`;
      const jpegFilename = `${baseName}-${key}.jpg`;

      const webpPath = path.join(targetDir, webpFilename);
      const jpegPath = path.join(targetDir, jpegFilename);

      await sharp(inputBuffer)
        .resize({
          width,
          withoutEnlargement: true,
        })
        .webp({
          quality: 80,
        })
        .toFile(webpPath);

      await sharp(inputBuffer)
        .resize({
          width,
          withoutEnlargement: true,
        })
        .jpeg({
          quality: 85,
          mozjpeg: true,
        })
        .toFile(jpegPath);

      imageResult.webp[key] = `/uploads/${folder}/${webpFilename}`;
      imageResult.jpeg[key] = `/uploads/${folder}/${jpegFilename}`;
    }

    return imageResult;
  } finally {
    // Jangan sampai upload gagal hanya karena file temp gagal dihapus
    await safeDeleteFile(inputPath);
  }
};
