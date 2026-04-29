# 🔧 Backend WisataKu - API Server

**Backend WisataKu** adalah REST API server yang dibangun dengan Node.js dan Express untuk menangani logika bisnis pemesanan tiket wisata. Server ini terhubung dengan database PostgreSQL untuk penyimpanan data yang aman dan reliable.

---

## 📋 Daftar Isi

- [Fitur](#-fitur)
- [Tech Stack](#-tech-stack)
- [Struktur Folder](#-struktur-folder)
- [Instalasi & Setup](#-instalasi--setup)
- [Menjalankan Server](#-menjalankan-server)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Error Handling](#-error-handling)
- [Development Guide](#-development-guide)

---

## ✨ Fitur

### 🎫 Pemesanan Tiket

- ✅ Create order tiket wisata
- ✅ Generate QR code unik untuk setiap pemesanan
- ✅ Simpan data pemesanan ke database
- ✅ Validasi input form

### 🔍 Validasi Tiket (Admin)

- ✅ Scan & validasi QR code
- ✅ Update status tiket menjadi USED
- ✅ Cegah double scanning
- ✅ Feedback real-time

### 📊 Database Management

- ✅ Sequelize ORM untuk query yang aman
- ✅ Migration & model management
- ✅ Data relationships & associations
- ✅ Transaction support

### 🔐 API Security

- ✅ CORS enabled untuk semua origin (development)
- ✅ Body parser untuk JSON requests
- ✅ Error handling yang proper
- ✅ Request validation

---

## 🛠️ Tech Stack

```
Node.js 16+              → Runtime JavaScript
Express 5.2             → Web framework
PostgreSQL 12+          → Relational database
Sequelize 6.37          → ORM (Object-Relational Mapping)
QRCode 1.5              → Generate QR code
UUID 13                 → Generate unique identifiers
CORS 2.8                → Cross-Origin Resource Sharing
Dotenv 17               → Environment variables
Nodemon 3.1             → Auto-restart dev server
pg 8.20                 → PostgreSQL client
pg-hstore 2.3           → Serialization for hstore
```

---

## 📁 Struktur Folder

```
backend-wisata/
├── config/
│   └── database.js              # 🔧 Database connection & Sequelize setup
├── controllers/
│   ├── ticketController.js      # 🎫 Logika pemesanan tiket
│   └── adminController.js       # 👨‍💼 Logika validasi tiket admin
├── models/
│   └── Ticket.js                # 📊 Model/Schema tabel Ticket
├── routes/
│   └── apiRoutes.js             # 🛣️ Definisi endpoint API
├── index.js                     # ⚙️ Entry point server
├── package.json                 # 📦 Dependencies & scripts
├── .env                         # 🔐 Environment variables (not committed)
└── README.md                    # 📖 Dokumentasi (file ini)
```

---

## 🚀 Instalasi & Setup

### Prerequisites

- **Node.js** v16+ ([Download](https://nodejs.org/))
- **PostgreSQL** v12+ ([Download](https://www.postgresql.org/download/))
- **npm** atau **yarn**

### Step 1: Setup Database PostgreSQL

```bash
# Buka PostgreSQL terminal atau pgAdmin
# Jalankan query berikut:

-- Buat database baru
CREATE DATABASE wisata_db;

-- (Optional) Buat user khusus
CREATE USER wisata_user WITH PASSWORD 'your_password';
ALTER ROLE wisata_user WITH CREATEDB;
GRANT ALL PRIVILEGES ON DATABASE wisata_db TO wisata_user;

-- Verifikasi
\l  -- List databases
\du -- List users
```

### Step 2: Setup Backend Repository

```bash
cd backend-wisata

# Install dependencies
npm install
```

### Step 3: Setup Environment Variables

```bash
# Buat file .env
cat > .env << EOF
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=wisata_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password

# Server Configuration
NODE_ENV=development
PORT=5000

# (Optional) Add more config
JWT_SECRET=your_secret_key
API_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173
EOF
```

**Penjelasan variabel:**
| Variable | Deskripsi |
|----------|-----------|
| `DB_HOST` | Host database PostgreSQL |
| `DB_PORT` | Port PostgreSQL (default 5432) |
| `DB_NAME` | Nama database yang dibuat |
| `DB_USER` | Username PostgreSQL |
| `DB_PASSWORD` | Password user PostgreSQL |
| `NODE_ENV` | Environment (development/production) |
| `PORT` | Port server Express (default 5000) |

### Step 4: Jalankan Server

```bash
# Dengan auto-restart (development)
npm start

# Output:
# Database & Tabel siap!
# Server berjalan di http://localhost:5000
```

---

## 💻 Menjalankan Server

### Development Mode (dengan Nodemon)

```bash
npm start
```

- Auto-restart ketika file berubah
- Console logs untuk debugging
- Perfect untuk development

### Production Mode

```bash
NODE_ENV=production node index.js
```

- No auto-restart
- Optimized untuk performa
- Gunakan process manager seperti PM2

### Verifikasi Server Berjalan

```bash
# Test dengan curl
curl http://localhost:5000/api/order

# Atau gunakan Postman:
# POST http://localhost:5000/api/order
```

---

## 📡 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Authentication

Saat ini API belum memerlukan authentication. (Planned feature: JWT token)

---

## 📮 API Endpoints

### 1. POST `/order` - Pemesanan Tiket Baru

**Deskripsi**: Membuat pesanan tiket wisata baru dan generate QR code

**Endpoint**: `POST /api/order`

**Request Headers**:

```http
Content-Type: application/json
```

**Request Body**:

```json
{
  "guestName": "John Doe",
  "email": "john@example.com",
  "ticketType": "Tiket Reguler",
  "visitDate": "2026-12-20"
}
```

**Request Body Validation**:
| Field | Type | Required | Deskripsi |
|-------|------|----------|-----------|
| `guestName` | String | ✅ | Nama pengunjung (min 3 char) |
| `email` | String | ✅ | Email pengunjung (valid email) |
| `ticketType` | String | ✅ | Jenis tiket (Reguler, Premium, dll) |
| `visitDate` | String | ✅ | Tanggal kunjung (YYYY-MM-DD) |

**Response (201 Created)**:

```json
{
  "message": "Pembelian Berhasil",
  "data": {
    "ticketId": "550e8400-e29b-41d4-a716-446655440000",
    "guestName": "John Doe",
    "email": "john@example.com",
    "ticketType": "Tiket Reguler",
    "visitDate": "2026-12-20",
    "qrCodeImage": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAA...",
    "qrCodeString": "Tiket Reguler-550e8400-e29b-41d4-a716-446655440000",
    "status": "PAID"
  }
}
```

**Response Field Explanation**:
| Field | Deskripsi |
|-------|-----------|
| `ticketId` | UUID unik untuk ticket |
| `qrCodeImage` | Base64 encoded PNG gambar QR code |
| `qrCodeString` | String data yang ter-encode di QR code |
| `status` | Status tiket (PAID, USED, EXPIRED, CANCELLED) |

**cURL Example**:

```bash
curl -X POST http://localhost:5000/api/order \
  -H "Content-Type: application/json" \
  -d '{
    "guestName": "John Doe",
    "email": "john@example.com",
    "ticketType": "Tiket Reguler",
    "visitDate": "2026-12-20"
  }'
```

**JavaScript/Fetch Example**:

```javascript
const response = await fetch("http://localhost:5000/api/order", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    guestName: "John Doe",
    email: "john@example.com",
    ticketType: "Tiket Reguler",
    visitDate: "2026-12-20",
  }),
});

const result = await response.json();
console.log(result);
```

**Axios Example**:

```javascript
const axios = require("axios");

axios
  .post("http://localhost:5000/api/order", {
    guestName: "John Doe",
    email: "john@example.com",
    ticketType: "Tiket Reguler",
    visitDate: "2026-12-20",
  })
  .then((response) => console.log(response.data))
  .catch((error) => console.error(error));
```

---

### 2. POST `/scan` - Validasi QR Code (Admin)

**Deskripsi**: Validasi QR code tiket dan ubah status menjadi USED

**Endpoint**: `POST /api/scan`

**Request Headers**:

```http
Content-Type: application/json
```

**Request Body**:

```json
{
  "qrCodeString": "Tiket Reguler-550e8400-e29b-41d4-a716-446655440000"
}
```

**Response (200 OK)**:

```json
{
  "message": "Tiket Sah - Status Berhasil Diubah ke USED",
  "data": {
    "ticketId": "550e8400-e29b-41d4-a716-446655440000",
    "guestName": "John Doe",
    "email": "john@example.com",
    "ticketType": "Tiket Reguler",
    "visitDate": "2026-12-20",
    "status": "USED",
    "usedAt": "2026-12-20T10:30:00Z"
  }
}
```

**Error Response (404 Not Found)**:

```json
{
  "message": "Tiket tidak ditemukan",
  "error": "TICKET_NOT_FOUND"
}
```

**Error Response (400 Bad Request - Already Used)**:

```json
{
  "message": "Tiket sudah pernah digunakan pada 2026-12-20T09:15:00Z",
  "error": "TICKET_ALREADY_USED"
}
```

**cURL Example**:

```bash
curl -X POST http://localhost:5000/api/scan \
  -H "Content-Type: application/json" \
  -d '{
    "qrCodeString": "Tiket Reguler-550e8400-e29b-41d4-a716-446655440000"
  }'
```

---

## 🗄️ Database Schema

### Tabel: Tickets

```sql
CREATE TABLE "Tickets" (
  id VARCHAR(36) PRIMARY KEY,
  guestName VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  ticketType VARCHAR(100) NOT NULL,
  visitDate DATE NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'PAID',
  qrCodeString TEXT NOT NULL UNIQUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Field Definitions**:
| Field | Type | Deskripsi |
|-------|------|-----------|
| `id` | UUID | Primary key (auto-generated) |
| `guestName` | VARCHAR | Nama pengunjung |
| `email` | VARCHAR | Email pengunjung |
| `ticketType` | VARCHAR | Tipe tiket (Reguler, Premium) |
| `visitDate` | DATE | Tanggal kunjung |
| `status` | VARCHAR | PAID, USED, EXPIRED, CANCELLED |
| `qrCodeString` | TEXT | String yang di-encode dalam QR code |
| `createdAt` | TIMESTAMP | Waktu pembuatan record |
| `updatedAt` | TIMESTAMP | Waktu update terakhir |

---

## 🔌 Koneksi Database

### File: `config/database.js`

```javascript
const { Sequelize } = require("sequelize");
const dotenv = require("dotenv");

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres",
    logging: false, // Set true untuk melihat SQL queries
  },
);

// Test koneksi
sequelize
  .authenticate()
  .then(() => console.log("✅ Database connected"))
  .catch((err) => console.error("❌ Database error:", err));

module.exports = sequelize;
```

### Troubleshooting Database Connection

**Error: "connect ECONNREFUSED"**

```
Solusi:
- Pastikan PostgreSQL service sudah running
- Cek PORT (default 5432)
```

**Error: "password authentication failed"**

```
Solusi:
- Verifikasi DB_USER & DB_PASSWORD di .env
- Reset password user PostgreSQL jika lupa
```

**Error: "database ... does not exist"**

```
Solusi:
- Buat database terlebih dahulu
- Cek nama database di .env
```

---

## 🎫 Ticket Model

### File: `models/Ticket.js`

```javascript
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Ticket = sequelize.define(
  "Ticket",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    guestName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    ticketType: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    visitDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING(50),
      defaultValue: "PAID",
    },
    qrCodeString: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "Tickets",
    timestamps: true,
  },
);

module.exports = Ticket;
```

---

## 🎯 Controllers

### File: `controllers/ticketController.js`

**Fungsi**: Menangani logika pemesanan tiket

```javascript
exports.orderTicket = async (req, res) => {
  try {
    const { guestName, email, ticketType, visitDate } = req.body;

    // 1. Validasi input
    if (!guestName || !email || !ticketType || !visitDate) {
      return res.status(400).json({
        message: "Semua field harus diisi",
        error: "VALIDATION_ERROR",
      });
    }

    // 2. Generate QR code string
    const uniqueString = `${ticketType}-${uuidv4()}`;

    // 3. Generate QR code image (Base64)
    const qrImage = await QRCode.toDataURL(uniqueString);

    // 4. Simpan ke database
    const newTicket = await Ticket.create({
      guestName,
      email,
      ticketType,
      visitDate,
      status: "PAID",
      qrCodeString: uniqueString,
    });

    // 5. Kirim response
    res.status(201).json({
      message: "Pembelian Berhasil",
      data: {
        ticketId: newTicket.id,
        guestName: newTicket.guestName,
        qrCodeImage: qrImage,
        qrCodeString: uniqueString,
        status: newTicket.status,
        visitDate: newTicket.visitDate,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal membuat pesanan",
      error: error.message,
    });
  }
};
```

### File: `controllers/adminController.js`

**Fungsi**: Menangani validasi tiket admin

```javascript
exports.validateTicket = async (req, res) => {
  try {
    const { qrCodeString } = req.body;

    // 1. Cari tiket di database
    const ticket = await Ticket.findOne({
      where: { qrCodeString },
    });

    // 2. Cek apakah tiket ditemukan
    if (!ticket) {
      return res.status(404).json({
        message: "Tiket tidak ditemukan",
        error: "TICKET_NOT_FOUND",
      });
    }

    // 3. Cek status tiket
    if (ticket.status === "USED") {
      return res.status(400).json({
        message: `Tiket sudah pernah digunakan pada ${ticket.updatedAt}`,
        error: "TICKET_ALREADY_USED",
      });
    }

    // 4. Update status ke USED
    ticket.status = "USED";
    await ticket.save();

    // 5. Kirim response sukses
    res.status(200).json({
      message: "Tiket Sah - Status Berhasil Diubah ke USED",
      data: {
        ticketId: ticket.id,
        guestName: ticket.guestName,
        ticketType: ticket.ticketType,
        visitDate: ticket.visitDate,
        status: ticket.status,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal validasi tiket",
      error: error.message,
    });
  }
};
```

---

## 🛣️ Routes

### File: `routes/apiRoutes.js`

```javascript
const express = require("express");
const router = express.Router();
const ticketController = require("../controllers/ticketController");
const adminController = require("../controllers/adminController");

// Public route untuk order tiket
router.post("/order", ticketController.orderTicket);

// Admin route untuk scan/validasi tiket
router.post("/scan", adminController.validateTicket);

module.exports = router;
```

---

## ❌ Error Handling

### HTTP Status Codes

| Code | Meaning      | Contoh                |
| ---- | ------------ | --------------------- |
| 201  | Created      | Order berhasil dibuat |
| 200  | OK           | Validasi berhasil     |
| 400  | Bad Request  | Input tidak valid     |
| 404  | Not Found    | Tiket tidak ditemukan |
| 500  | Server Error | Database error        |

### Error Response Format

```json
{
  "message": "Deskripsi error yang user-friendly",
  "error": "ERROR_CODE_MACHINE_READABLE"
}
```

### Common Errors

**Validasi Input Error**:

```json
{
  "message": "Semua field harus diisi",
  "error": "VALIDATION_ERROR"
}
```

**Tiket Tidak Ditemukan**:

```json
{
  "message": "Tiket tidak ditemukan",
  "error": "TICKET_NOT_FOUND"
}
```

**Tiket Sudah Digunakan**:

```json
{
  "message": "Tiket sudah pernah digunakan pada ...",
  "error": "TICKET_ALREADY_USED"
}
```

**Server Error**:

```json
{
  "message": "Gagal membuat pesanan",
  "error": "INTERNAL_SERVER_ERROR"
}
```

---

## 🔧 Development Guide

### Menambah Endpoint API Baru

#### Step 1: Buat Controller Method

```javascript
// controllers/newController.js
exports.newFunction = async (req, res) => {
  try {
    const { param1, param2 } = req.body;

    // Logika bisnis di sini

    res.status(200).json({
      message: "Success",
      data: {
        /* response data */
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error message",
      error: error.message,
    });
  }
};
```

#### Step 2: Daftarkan Route

```javascript
// routes/apiRoutes.js
router.post("/newroute", newController.newFunction);
```

#### Step 3: Test dengan Postman

```
POST http://localhost:5000/api/newroute
Headers: Content-Type: application/json
Body: { "param1": "value1", "param2": "value2" }
```

---

### Debugging Tips

#### Enable SQL Logging

```javascript
// config/database.js
const sequelize = new Sequelize(..., {
  logging: console.log  // Show all SQL queries
});
```

#### Test Query Langsung

```bash
# Gunakan psql client PostgreSQL
psql -U postgres -d wisata_db
\d Tickets  -- Lihat schema tabel
SELECT * FROM "Tickets";  -- Query data
```

#### Use Postman untuk Testing API

1. Import collection (atau buat manual)
2. Test setiap endpoint dengan berbagai input
3. Lihat response & error messages
4. Save successful requests untuk dokumentasi

---

### Environment untuk Development vs Production

**Development (.env)**:

```env
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PASSWORD=simple_password
```

**Production (.env.production)**:

```env
NODE_ENV=production
PORT=3000
DB_HOST=db.example.com
DB_PASSWORD=strong_secure_password
```

---

## 📚 Useful Commands

```bash
# Development
npm start                    # Auto-restart server

# Database
psql -U postgres -d wisata_db  # Connect to DB
npm run migrate              # Run migrations (if setup)

# Testing
npm test                     # Run tests (if setup)

# Linting
npm run lint                 # Check code quality (if setup)

# Production build
npm run build                # Build untuk production
npm run start:prod           # Run production server
```

---

## 🐛 Troubleshooting

### Server crashes on startup

**Error**: "listen EADDRINUSE: address already in use :::5000"

```
Solusi:
- Port 5000 sudah digunakan app lain
- Kill proses: lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill
- Atau ganti PORT di .env
```

### Cannot find module 'express'

**Error**: "Error: Cannot find module 'express'"

```
Solusi:
- npm install untuk install dependencies
- Cek node_modules folder ada
```

### CORS Error dari Frontend

**Error**: "Access to XMLHttpRequest blocked by CORS"

```
Solusi:
- Backend sudah punya app.use(cors())
- Cek frontend API URL sudah benar
- Browser CORS hanya blok di production, tidak di localhost
```

---

## 📞 Support & Kontribusi

Jika ada pertanyaan atau issues:

- 📧 Hubungi via email
- 💬 Buat issue di GitHub
- 🤝 Kirim pull request untuk improvement

---

## 📄 Lisensi

Project ini menggunakan lisensi **ISC**.

---

**Last Updated**: April 2026  
**Version**: 1.0.0  
**Made with ❤️ using Node.js & Express**
