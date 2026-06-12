// src/services/emailService.js

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT || 465),
  secure: process.env.MAIL_SECURE === "true",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

const formatRupiah = (value) => {
  return `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
};

const dataUrlToBuffer = (dataUrl) => {
  if (!dataUrl || !dataUrl.includes(",")) {
    throw new Error("QR Code image tidak valid");
  }

  const base64 = dataUrl.split(",")[1];
  return Buffer.from(base64, "base64");
};

exports.sendGuestTicketEmail = async ({
  to,
  guestName,
  order,
  qrCodeImage,
}) => {
  if (!to) {
    throw new Error("Email tujuan tidak tersedia");
  }

  if (!qrCodeImage) {
    throw new Error("QR Code image tidak tersedia");
  }

  const qrBuffer = dataUrlToBuffer(qrCodeImage);

  const mailOptions = {
    from: process.env.MAIL_FROM || process.env.MAIL_USER,
    to,
    subject: `E-Ticket Wisataku Negeri Kahyangan - ${order.title}`,
    html: `
      <div style="font-family: Arial, sans-serif; background:#f6f7f9; padding:24px;">
        <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:18px; overflow:hidden; border:1px solid #e5e7eb;">
          <div style="background:#008080; padding:22px; color:white;">
            <h2 style="margin:0;">E-Ticket Wisataku Kahyangan</h2>
            <p style="margin:6px 0 0; opacity:.9;">Tiket kamu sudah aktif dan siap digunakan.</p>
          </div>

          <div style="padding:24px;">
            <p>Halo <b>${guestName}</b>,</p>
            <p>Terima kasih sudah melakukan pembelian tiket di Wisataku Negeri Kahyangan. Berikut detail tiket kamu:</p>

            <table style="width:100%; border-collapse:collapse; margin-top:16px;">
              <tr>
                <td style="padding:8px 0; color:#6b7280;">Order ID</td>
                <td style="padding:8px 0; font-weight:bold;">${order.id}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#6b7280;">Tiket</td>
                <td style="padding:8px 0; font-weight:bold;">${order.title}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#6b7280;">Lokasi</td>
                <td style="padding:8px 0; font-weight:bold;">${order.location || "-"}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#6b7280;">Tanggal Kunjungan</td>
                <td style="padding:8px 0; font-weight:bold;">${order.visitDate}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#6b7280;">Jam Kunjungan</td>
                <td style="padding:8px 0; font-weight:bold;">${order.visitTime || "-"}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#6b7280;">Jumlah</td>
                <td style="padding:8px 0; font-weight:bold;">${order.qty} tiket</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#6b7280;">Total</td>
                <td style="padding:8px 0; font-weight:bold; color:#008080;">${formatRupiah(order.total)}</td>
              </tr>
            </table>

            <div style="text-align:center; margin-top:28px;">
              <p style="font-weight:bold; margin-bottom:12px;">Tunjukkan QR ini ke petugas saat masuk:</p>
              <img src="cid:qr-ticket" alt="QR Ticket" style="width:220px; height:220px; border:8px solid #f3f4f6; border-radius:12px;" />
            </div>

            <div style="background:#fff7ed; border:1px solid #fed7aa; padding:14px; border-radius:12px; margin-top:24px; color:#9a3412;">
              <b>Catatan:</b> QR hanya berlaku untuk tiket yang sudah dibayar dan hanya dapat digunakan satu kali sebelum atau sama dengan tanggal kunjungan.
            </div>
          </div>
          
        </div>
      </div>
    `,
    attachments: [
      {
        filename: `qr-ticket-${order.id}.png`,
        content: qrBuffer,
        cid: "qr-ticket",
      },
    ],
  };

  return await transporter.sendMail(mailOptions);
};

exports.verifyMailConnection = async () => {
  return await transporter.verify();
};

// OTP
exports.sendPasswordResetOtpEmail = async ({ to, name, otp }) => {
  if (!to) {
    throw new Error("Email tujuan tidak tersedia");
  }

  return await transporter.sendMail({
    from: process.env.MAIL_FROM || process.env.MAIL_USER,
    to,
    subject: "Kode OTP Reset Password WisataKu",
    html: `
      <div style="font-family: Arial, sans-serif; background:#f6f7f9; padding:24px;">
        <div style="max-width:560px; margin:auto; background:#ffffff; border-radius:18px; overflow:hidden; border:1px solid #e5e7eb;">
          <div style="background:#008080; padding:22px; color:white;">
            <h2 style="margin:0;">Reset Password WisataKu</h2>
            <p style="margin:6px 0 0; opacity:.9;">Gunakan kode OTP berikut untuk mengganti password.</p>
          </div>

          <div style="padding:24px;">
            <p>Halo <b>${name || "Pengguna WisataKu"}</b>,</p>
            <p>Kami menerima permintaan reset password untuk akun kamu.</p>

            <div style="text-align:center; margin:28px 0;">
              <div style="display:inline-block; letter-spacing:8px; font-size:32px; font-weight:800; color:#008080; background:#e0f2f1; padding:16px 24px; border-radius:14px;">
                ${otp}
              </div>
            </div>

            <p>Kode OTP ini berlaku selama <b>10 menit</b>.</p>

            <div style="background:#fff7ed; border:1px solid #fed7aa; padding:14px; border-radius:12px; margin-top:20px; color:#9a3412;">
              Jika kamu tidak meminta reset password, abaikan email ini.
            </div>
          </div>
        </div>
      </div>
    `,
  });
};
