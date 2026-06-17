Readme keseluruhan

# 🏖️ WisataKu - Sistem Pemesanan Tiket Wisata

![Status](https://img.shields.io/badge/status-active-brightgreen)
![Version](https://img.shields.io/badge/version-2.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

**WisataKu** adalah aplikasi web full-stack modern untuk pemesanan tiket wisata dengan fitur progressive web app (PWA), e-ticket berbasis QR, pembayaran Midtrans, dan dashboard admin lengkap.

---

## 📋 Daftar Isi

1. [Ringkasan Proyek](#-ringkasan-proyek)
2. [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
3. [Struktur Proyek](#-struktur-proyek)
4. [Quick Start](#-quick-start)
5. [Fitur Utama](#-fitur-utama)
6. [Alur Bisnis](#-alur-bisnis)
7. [Dokumentasi Lengkap](#-dokumentasi-lengkap)
8. [Kontribusi](#-kontribusi)

---

## 🎯 Ringkasan Proyek

WisataKu terdiri dari dua bagian utama:

| Bagian       | Teknologi                      | Deskripsi                                             |
| ------------ | ------------------------------ | ----------------------------------------------------- |
| **Frontend** | React 19 + Vite + TailwindCSS  | UI responsif dengan PWA support, untuk user dan admin |
| **Backend**  | Node.js + Express + PostgreSQL | REST API lengkap dengan integrasi payment, email, QR  |

### Fitur Kunci

- ✅ **Pemesanan Tiket Online** - Browse, pilih, checkout dengan real-time calculation
- ✅ **E-Ticket QR Code** - Tiket digital unik untuk setiap order
- ✅ **Payment Gateway** - Integrasi Midtrans untuk pembayaran aman
- ✅ **Admin Dashboard** - Kelola tiket, destinasi, users, dan scan QR
- ✅ **Progressive Web App** - Install ke home screen, offline support, push notifications
- ✅ **Jelajahi Destinasi** - Browse wisata, kuliner lokal dengan filter & search
- ✅ **Email Notifications** - Konfirmasi order, reset password, order updates
- ✅ **Offline Sales Tracking** - Catat penjualan offline (cash, QRIS, transfer)
- ✅ **Report Generation** - Export laporan penjualan ke Excel

---

## 🛠️ Teknologi yang Digunakan

### Frontend Stack

```
React 19.2.0              → UI Framework terbaru dengan hooks
React Router 7.12.0      → Client-side routing
Vite 7.2.4               → Build tool super cepat (ESM native)
TailwindCSS 3.4.17       → Utility-first CSS framework
Axios 1.13.2             → HTTP client dengan interceptors
QRCode.react 4.2.0       → QR code generation
React QR Scanner 2.5.1   → QR code scanner dari kamera
Vite PWA Plugin 1.2.0    → Progressive Web App support
```

### Backend Stack

```
Express 5.2.1            → Web framework
Sequelize 6.37.7        → ORM untuk database
PostgreSQL 12+          → Database relasional
JWT                     → Authentication token-based
bcryptjs                → Password hashing
Multer 2.1.1            → File upload handling
Sharp 0.34.5            → Image compression & optimization
QRCode 1.5.4            → QR code generation
Nodemailer 8.0.10       → Email service
Web-Push 3.6.7          → Push notifications
Midtrans SDK            → Payment integration
ExcelJS 4.4.0           → Excel report generation
```

---

## 📁 Struktur Proyek

```
WisataKu/
│
├── 📄 README.md                    ← Dokumentasi umum (file ini)
├── .git/                           ← Git version control
├── .gitignore
│
├── frontend-wisata/                ← React PWA Application
│   ├── 📄 README.md               ← Dokumentasi frontend detail
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── eslint.config.js
│   ├── .env.example
│   ├── index.html
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── Pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── JelajahiPage.jsx
│   │   │   ├── DetailPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── SuccessPage.jsx
│   │   │   ├── PesananPage.jsx
│   │   │   ├── OrderDetailPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ForgotPasswordPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── AboutUsPage.jsx
│   │   │   └── Admin/
│   │   ├── components/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── assets/
│   └── public/
│
└── backend-wisata/                 ← Express API Server
    ├── 📄 README.md                ← Dokumentasi backend detail
    ├── package.json
    ├── .env.example
    ├── generateVapid.js
    ├── src/
    │   ├── server.js
    │   ├── config/
    │   ├── controllers/
    │   ├── models/
    │   ├── routes/
    │   ├── middleware/
    │   ├── services/
    │   ├── validations/
    │   ├── utils/
    │   └── uploads/
    └── postman_collection.json
```

---

## 🚀 Quick Start

### Prasyarat

- **Node.js** v18+
- **PostgreSQL** v12+
- **npm** v8+ atau **yarn** v1.22+

### 1️⃣ Clone & Setup Awal

```bash
git clone <repository-url>
cd WisataKu

# Buat database PostgreSQL
createdb wisata_db
```

### 2️⃣ Setup Backend

```bash
cd backend-wisata
npm install
cp .env.example .env.local
# Edit .env.local sesuai konfigurasi Anda
npm run dev
```

### 3️⃣ Setup Frontend

```bash
cd frontend-wisata
npm install
cp .env.example .env.local
# Edit .env.local: VITE_API_URL=http://localhost:5000/api
npm run dev
```

### 4️⃣ Akses Aplikasi

- **User Frontend**: http://localhost:5173
- **Admin Panel**: http://localhost:5173/admin
- **API**: http://localhost:5000/api

---

## ✨ Fitur Utama

### 👥 User Features

- 🎫 Browse & filter tiket, destinasi, jelajahi
- 🛒 Checkout dengan real-time price calculation
- 💳 Pembayaran via Midtrans (CC, e-wallet, bank transfer)
- 🎟️ E-ticket dengan QR code unik
- 📱 Order history untuk user login
- 👤 Profile management & avatar upload
- 🔐 Auth dengan register, login, forgot password OTP
- 📲 PWA features (install, offline, push notifications)

### 👨‍💼 Admin Features

- 🔐 JWT-based authentication
- 📊 Dashboard dengan analytics & statistik
- 🎫 CRUD ticket packages
- 🗺️ CRUD destinasi wisata
- 🌍 CRUD jelajahi (kuliner, wisata lokal)
- 🎨 CRUD banners (event/promosi)
- 👥 Manage users
- 📷 QR scanner untuk validasi tiket
- 📈 Generate laporan penjualan Excel
- 💰 Track penjualan offline
- ✉️ Email tools (test, send tickets)

---

## 🔄 Alur Bisnis

1. **Browse** → User lihat tiket & destinasi
2. **Pilih** → Klik detail & pesan
3. **Checkout** → Input data & quantity
4. **Pembayaran** → Midtrans payment
5. **Konfirmasi** → Terima QR code
6. **Validasi** → Admin scan QR di gate
7. **Masuk** → Tiket berhasil divalidasi

---

## 📚 Dokumentasi Lengkap

- **[Frontend README](./frontend-wisata/README.md)** - Detail setup, struktur, routing, komponen
- **[Backend README](./backend-wisata/README.md)** - Detail database, API endpoints, services

---

## 🤝 Kontribusi

1. Branch baru: `git checkout -b feature/nama-fitur`
2. Commit: `git commit -am 'Add: deskripsi'`
3. Push: `git push origin feature/nama-fitur`
4. Pull Request

---

## 📞 Support

Untuk bantuan atau pertanyaan, buat issue di GitHub atau hubungi project lead.

---

**Last Updated**: 17 Juni 2026  
**Version**: 2.0.0  
**Status**: Active Development 🚀
