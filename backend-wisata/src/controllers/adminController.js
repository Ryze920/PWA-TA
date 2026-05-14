// src/controllers/adminController.js
// const Ticket = require("../models/Ticket");

exports.validateTicket = async (req, res) => {
  try {
    // Petugas mengirim string QR hasil scan
    const { qrString } = req.body;

    // 1. Cek Database: Apakah tiket ada?
    const ticket = await Ticket.findOne({ where: { qrCodeString: qrString } });

    if (!ticket) {
      return res.status(404).json({ message: "TIKET TIDAK DITEMUKAN / PALSU" });
    }

    // 2. Logika Validasi (Sesuai Diagram Validasi Anda)

    // Cek Tanggal (Opsional: harus hari ini)
    const today = new Date().toISOString().slice(0, 10);
    if (ticket.visitDate !== today) {
      return res
        .status(400)
        .json({ message: "TANGGAL KUNJUNGAN SALAH", detail: ticket });
    }

    // Cek Status Penggunaan
    if (ticket.status === "USED") {
      return res
        .status(400)
        .json({ message: "TIKET SUDAH DIPAKAI SEBELUMNYA", detail: ticket });
    }

    // 3. Jika Lolos Semua Cek -> Update jadi USED
    ticket.status = "USED";
    await ticket.save();

    res.status(200).json({
      message: "IZINKAN MASUK",
      guest: ticket.guestName,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// endpoint dashboard admin
exports.dashboard = async (req, res) => {
  res.json({
    success: true,
    message: "Selamat datang Admin Ganteng  😎🚀",
    user: req.user,
  });
};
