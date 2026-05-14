const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/database");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express(); // ← deklarasi PERTAMA

// Middleware — urutan penting!
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  Admin Ganteng
app.use("/api/admin", adminRoutes); 
// Routes
app.use("/api/auth", authRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("API WisataKu berjalan lancar 🚀");
});

const PORT = process.env.PORT || 5000;

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("✅ Database PostgreSQL berhasil terhubung!");
    app.listen(PORT, () => {
      console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Gagal terhubung ke database:", err);
  });
