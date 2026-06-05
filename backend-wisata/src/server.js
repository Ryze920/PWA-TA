// src/server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/database");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const ticketRoutes = require("./routes/ticketRoutes");
const destinationRoutes = require("./routes/destinationRoutes");
const bannerRoutes = require("./routes/bannerRoutes");
const path = require("path");
const uploadRoutes = require("./routes/uploadRoutes");
const orderRoutes = require("./routes/orderRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const jelajahiRoutes = require("./routes/jelajahiRoutes");
const { errorHandler } = require("./middleware/errorMiddleware");
const offlineSaleRoutes = require("./routes/offlineSaleRoutes");
const reportRoutes = require("./routes/reportRoutes");
const mailRoutes = require("./routes/mailRoutes");

const app = express(); // ← deklarasi PERTAMA

// Middleware — urutan penting!
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  Admin Ganteng
app.use("/api/admin", adminRoutes);
// Routes
app.use("/api/auth", authRoutes);
// Routes Tiket
app.use("/api/tickets", ticketRoutes);
// Routes Destinasi
app.use("/api/destinations", destinationRoutes);
// Routes Banner
app.use("/api/banners", bannerRoutes);
// Routes Upload
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // Static file serving untuk gambar
app.use("/api/uploads", uploadRoutes);
// Routes Order
app.use("/api/orders", orderRoutes);
// Routes Notification
app.use("/api/notifications", notificationRoutes);
// Routes Payment
app.use("/api/payments", paymentRoutes);
// Routes Jelajahi
app.use("/api/jelajahi", jelajahiRoutes);
// Routes Offline Sales
app.use("/api/offline-sales", offlineSaleRoutes);
// Routes Report
app.use("/api/reports", reportRoutes);
// Routes Mail
app.use("/api/mail", mailRoutes);
// Test Route
app.get("/", (req, res) => {
  res.send("API WisataKu berjalan lancar 🚀");
});

// Error handler — taruh setelah semua route
app.use(errorHandler);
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
