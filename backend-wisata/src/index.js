const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const apiRoutes = require("./routes/apiRoutes");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Agar Frontend (React) bisa akses Backend
app.use(express.json()); // Agar bisa baca JSON dari body request

// Routes
app.use("/api", apiRoutes);

// Sync Database & Start Server
// force: false artinya jangan hapus data lama kalau server restart
sequelize.sync({ force: false }).then(() => {
  console.log("Database & Tabel siap!");
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
});
