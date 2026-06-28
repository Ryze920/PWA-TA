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
3. [Database](#-database)
4. [Struktur Proyek](#-struktur-proyek)
5. [Quick Start](#-quick-start)
6. [Fitur Utama](#-fitur-utama)
7. [Alur Bisnis](#-alur-bisnis)
8. [Dokumentasi Lengkap](#-dokumentasi-lengkap)
9. [Kontribusi](#-kontribusi)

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

## �️ Database

Backend WisataKu menggunakan PostgreSQL sebagai basis data relasional. Koneksi database di-handle oleh Sequelize pada `backend-wisata/src/config/database.js`, dengan konfigurasi yang dibaca dari environment variables.

Variabel basis data yang digunakan:

- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`

### Skema Database Utama

#### `User`

- `id` UUID PK
- `name` STRING
- `email` STRING (unique, lowercase)
- `password` STRING
- `role` ENUM(`USER`, `ADMIN`)
- `avatar` STRING
- `createdAt`, `updatedAt`

#### `TicketPackage`

- `id` UUID PK
- `type` STRING (default `ticket`)
- `title` STRING
- `location` STRING
- `price` INTEGER
- `facilities` JSONB
- `description` TEXT
- `image` JSONB
- `isActive` BOOLEAN
- `createdAt`, `updatedAt`

#### `Destination`

- `id` UUID PK
- `type` STRING (default `destination`)
- `title` STRING
- `location` STRING
- `category` STRING
- `price` INTEGER
- `maxPassengers` INTEGER
- `duration` STRING
- `description` TEXT
- `route` JSONB
- `facilities` JSONB
- `image` JSONB
- `isActive` BOOLEAN
- `createdAt`, `updatedAt`

#### `Jelajahi`

- `id` UUID PK
- `type` STRING (default `jelajahi`)
- `name` STRING
- `lokasi` STRING
- `contact` STRING
- `sosialMedia` JSONB
- `category` STRING
- `rating` FLOAT
- `priceRange` STRING
- `distance` STRING
- `tags` JSONB
- `description` TEXT
- `image` JSONB
- `isActive` BOOLEAN
- `createdAt`, `updatedAt`

#### `Banner`

- `id` UUID PK
- `type` STRING (default `banner`)
- `title` STRING
- `location` STRING
- `description` TEXT
- `date` DATEONLY
- `startTime` STRING
- `endTime` STRING
- `duration` STRING
- `price` INTEGER
- `facilities` JSONB
- `image` JSONB
- `isActive` BOOLEAN
- `createdAt`, `updatedAt`

#### `Order`

- `id` UUID PK
- `userId` UUID
- `guestName` STRING
- `guestEmail` STRING
- `guestPhone` STRING
- `claimStatus` ENUM(`UNCLAIMED`, `CLAIMED`)
- `claimToken` TEXT (unique)
- `refId` UUID
- `refType` ENUM(`ticket`, `destination`, `banner`)
- `title` STRING
- `location` STRING
- `price` INTEGER
- `qty` INTEGER
- `total` INTEGER
- `visitDate` DATEONLY
- `visitTime` STRING
- `status` ENUM(`PENDING`, `PAID`, `USED`, `CANCELLED`)
- `paymentStatus` ENUM(`UNPAID`, `PAID`, `FAILED`, `EXPIRED`)
- `inclusions` JSONB
- `image` JSONB
- `qrToken` TEXT (unique)
- `midtransOrderId` STRING
- `snapToken` STRING
- `snapRedirectUrl` TEXT
- `createdAt`, `updatedAt`

---

## �📁 Struktur Proyek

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
    ├── 📄 README_DETAIL.md         ← Setup & configuration guide lengkap
    ├── 📄 README_OLD.md            ← Dokumentasi versi lama
    ├── 📄 package.json             ← Dependencies & npm scripts
    ├── 📄 generateVapid.js         ← VAPID key generator
    ├── 📄 postman_collection.json  ← API testing collection
    ├── 📄 wisata.sqlite            ← SQLite backup (optional)
    ├── 📄 .env                     ← Environment variables (git-ignored)
    ├── 📄 .env.example             ← Environment template
    ├── node_modules/               ← Dependencies (auto-generated)
    ├── package-lock.json           ← Lock file
    │
    └── src/
        ├── 📄 server.js            ← 🚀 Main Application Entry Point
        │                           (Sequelize sync, Express setup, routes)
        │
        ├── config/
        │   └── database.js         └─ Sequelize + PostgreSQL Connection
        │
        ├── controllers/            ├─ 💼 Business Logic Layer (13 files)
        │   ├── adminController.js  │  ├─ Dashboard analytics & user management
        │   ├── authController.js   │  ├─ Register, login, password reset
        │   ├── bannerController.js │  ├─ Banner CRUD & event management
        │   ├── destinationController.js ├─ Destination CRUD & search
        │   ├── jelajahiController.js │  ├─ Local places CRUD & filtering
        │   ├── mailController.js   │  ├─ Email operations & templates
        │   ├── notificationController.js ├─ Push notifications management
        │   ├── offlineSaleController.js ├─ Offline sales tracking
        │   ├── orderController.js  │  ├─ Order creation & management
        │   ├── paymentController.js │ ├─ Midtrans payment integration
        │   ├── reportController.js │  ├─ Report generation & export
        │   ├── ticketController.js │  ├─ Ticket package CRUD
        │   └── uploadController.js │  └─ File uploads & image processing
        │
        ├── models/                 ├─ 📊 Sequelize ORM Models (9 files)
        │   ├── User.js             │  ├─ User accounts (id, email, password, role)
        │   ├── TicketPackage.js    │  ├─ Ticket packages (title, location, price, etc)
        │   ├── Destination.js      │  ├─ Destinations (tour packages with route/facilities)
        │   ├── Jelajahi.js         │  ├─ Local places (kuliner, wisata, rating)
        │   ├── Banner.js           │  ├─ Banners/events (date, time, price)
        │   ├── Order.js            │  ├─ Orders (ticket bookings, payment status, QR)
        │   ├── PushSubscription.js │  ├─ Web push subscriptions (endpoints, keys)
        │   ├── PasswordResetOtp.js │  ├─ OTP password reset management
        │   └── OfflineDailySale.js │  └─ Offline sales tracking (date, amount)
        │
        ├── routes/                 ├─ 🛣️ API Routes (13 files)
        │   ├── authRoutes.js       │  ├─ /api/auth (register, login, forgot-password)
        │   ├── ticketRoutes.js     │  ├─ /api/tickets (CRUD ticket packages)
        │   ├── destinationRoutes.js │ ├─ /api/destinations (CRUD + search)
        │   ├── jelajahiRoutes.js   │  ├─ /api/jelajahi (CRUD local places)
        │   ├── bannerRoutes.js     │  ├─ /api/banners (CRUD events/banners)
        │   ├── orderRoutes.js      │  ├─ /api/orders (create, list, claim tickets)
        │   ├── paymentRoutes.js    │  ├─ /api/payments (Midtrans webhook, status)
        │   ├── adminRoutes.js      │  ├─ /api/admin (dashboard, QR scan, users)
        │   ├── uploadRoutes.js     │  ├─ /api/uploads (image upload/serve)
        │   ├── notificationRoutes.js │ ├─ /api/notifications (push subscribe)
        │   ├── mailRoutes.js       │  ├─ /api/mail (email testing/sending)
        │   ├── offlineSaleRoutes.js │ ├─ /api/offline-sales (CRUD sales records)
        │   └── reportRoutes.js     │  └─ /api/reports (Excel export, statistics)
        │
        ├── middleware/             ├─ 🛡️ Middleware & Auth (5 files)
        │   ├── authMiddleware.js   │  ├─ JWT token verification (protect, optionalProtect)
        │   ├── adminMiddleware.js  │  ├─ Admin role authorization
        │   ├── errorMiddleware.js  │  ├─ Global error handler & formatting
        │   ├── uploadMiddleware.js │  ├─ Multer file upload validation
        │   └── validateMiddleware.js │ └─ Input validation & sanitization
        │
        ├── services/               ├─ 🔌 External Services (6 files)
        │   ├── api.js              │  ├─ Axios instance with interceptors
        │   ├── emailService.js     │  ├─ Nodemailer Gmail (registration, orders)
        │   ├── paymentService.js   │  ├─ Midtrans Snap payment gateway
        │   ├── notificationService.js │ ├─ Web-push notifications
        │   ├── qrService.js        │  ├─ QR code generation & validation
        │   └── imageService.js     │  └─ Sharp image compression & optimization
        │
        ├── validations/            ├─ ✅ Input Validation (1 file)
        │   └── authValidation.js   │  └─ Auth input schema validation
        │
        ├── utils/                  ├─ 🛠️ Utility Functions (3 files)
        │   ├── errorHandler.js     │  ├─ Custom error class & formatting
        │   ├── responseHandler.js  │  ├─ Standard response wrapper
        │   └── validators.js       │  └─ Email, UUID, password validators
        │
        └── uploads/                └─ 📦 File Storage
            ├── avatars/            ├─ User profile pictures
            ├── banners/            ├─ Banner/event images
            ├── destinations/       ├─ Destination photos
            ├── jelajahi/           ├─ Local place photos
            ├── tickets/            ├─ Ticket images
            └── temp/               └─ Temporary files
```

### Frontend Structure (`frontend-wisata/`)

```
frontend-wisata/
├── 📄 package.json
├── 📄 vite.config.js
├── 📄 tailwind.config.js
├── 📄 postcss.config.js
├── 📄 eslint.config.js
├── 📄 index.html
├── public/
│   └── screenshots/
├── dev-dist/                       ← PWA Service Worker
│   ├── registerSW.js
│   ├── sw.js
│   └── workbox-*.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── Pages/  (13 pages)
    │   ├── HomePage.jsx
    │   ├── JelajahiPage.jsx
    │   ├── DetailPage.jsx
    │   ├── CheckoutPage.jsx
    │   ├── SuccessPage.jsx
    │   ├── PesananPage.jsx
    │   ├── OrderDetailPage.jsx
    │   ├── LoginPage.jsx
    │   ├── RegisterPage.jsx
    │   ├── ForgotPasswordPage.jsx
    │   ├── ProfilePage.jsx
    │   ├── AboutUsPage.jsx
    │   └── Admin/
    │       ├── AdminDashboard.jsx
    │       ├── ManageTickets.jsx
    │       ├── ManageUsers.jsx
    │       ├── QRScanner.jsx
    │       ├── Reports.jsx
    │       └── (other admin pages)
    │
    ├── components/
    │   ├── Admin/                  ├─ Admin components
    │   ├── User/                   ├─ User components
    │   ├── DetailCard/             ├─ Detail cards
    │   └── services/               └─ Service components
    │
    ├── routes/
    │   └── AppRoutes.jsx
    │
    ├── services/                   ├─ API Services
    │   ├── authService.js
    │   ├── ticketService.js
    │   ├── orderService.js
    │   ├── paymentService.js
    │   ├── uploadService.js
    │   ├── notificationService.js
    │   └── apiClient.js
    │
    ├── utils/
    │   ├── formatters.js
    │   ├── validators.js
    │   ├── constants.js
    │   └── helpers.js
    │
    ├── data/
    │   └── dataNav.js
    │
    ├── layout/
    │   ├── PublicLayout.jsx
    │   └── AdminLayout.jsx
    │
    ├── assets/
    │   ├── icons/
    │   ├── images/
    │   └── fonts/
    │
    └── Image/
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
