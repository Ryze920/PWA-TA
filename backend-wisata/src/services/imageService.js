const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const sizes = {
  sm: 400,
  md: 800,
  lg: 1200,
};

exports.processImage = async (file, folder) => {
  const inputPath = file.path;
  const baseName = path.parse(file.filename).name;

  const targetDir = path.join("src", "uploads", folder);

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const imageResult = {
    alt: file.originalname,
    webp: {},
    jpeg: {},
  };

  for (const [key, width] of Object.entries(sizes)) {
    const webpFilename = `${baseName}-${key}.webp`;
    const jpegFilename = `${baseName}-${key}.jpg`;

    const webpPath = path.join(targetDir, webpFilename);
    const jpegPath = path.join(targetDir, jpegFilename);

    await sharp(inputPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(webpPath);

    await sharp(inputPath)
      .resize({ width, withoutEnlargement: true })
      .jpeg({ quality: 85 })
      .toFile(jpegPath);

    imageResult.webp[key] = `/uploads/${folder}/${webpFilename}`;
    imageResult.jpeg[key] = `/uploads/${folder}/${jpegFilename}`;
  }

  fs.unlinkSync(inputPath);

  return imageResult;
};
