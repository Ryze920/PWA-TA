const Ticket = require("../models/Ticket");
const QRCode = require("qrcode");
const { v4: uuidv4 } = require("uuid");

exports.orderTicket = async (req, res) => {
  try {
    const { guestName, email, ticketType, visitDate } = req.body;

    // 1. Simulasi Pembayaran Sukses (Sesuai diagram "Pembayaran Sukses? -> Ya")
    // Di real world, ini menunggu callback dari Payment Gateway (Midtrans/Xendit)

    // 2. Generate String Unik untuk QR
    const uniqueString = `${ticketType}-${uuidv4()}`;

    // 3. Generate Gambar QR Code (Base64) agar bisa langsung disimpan Frontend
    const qrImage = await QRCode.toDataURL(uniqueString);

    // 4. Simpan ke Database
    const newTicket = await Ticket.create({
      guestName,
      email,
      ticketType,
      visitDate,
      status: "PAID", // Langsung PAID sesuai asumsi sukses
      qrCodeString: uniqueString,
    });

    // 5. Kirim Respon ke PWA
    // Frontend nanti akan menyimpan data ini ke LocalStorage/Cache
    res.status(201).json({
      message: "Pembelian Berhasil",
      data: {
        ticketId: newTicket.id,
        guestName: newTicket.guestName,
        qrCodeImage: qrImage, // Ini yang ditampilkan di HP
        qrCodeString: uniqueString,
        status: newTicket.status,
        visitDate: newTicket.visitDate,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
