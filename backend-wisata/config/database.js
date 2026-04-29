const { Sequelize } = require("sequelize");
require("dotenv").config(); // Membaca file .env

// Koneksi ke Supabase PostgreSQL
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  protocol: "postgres",
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // Wajib untuk Supabase/koneksi Cloud
    },
  },
  logging: false, // Ubah ke console.log jika ingin melihat query SQL yang berjalan
});

// Test Koneksi
sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Koneksi ke Supabase (PostgreSQL) BERHASIL!");
  })
  .catch((err) => {
    console.error("❌ Gagal terkoneksi ke database:", err);
  });

module.exports = sequelize;
