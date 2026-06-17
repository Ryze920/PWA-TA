# 🔧 Backend WisataKu - API Server (v2.0)

![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=flat&logo=node.js)
![Express](https://img.shields.io/badge/Express-5.2.1-90C53F?style=flat&logo=express)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-12+-336791?style=flat&logo=postgresql)
![License](https://img.shields.io/badge/License-MIT-green)

Dokumentasi lengkap untuk backend WisataKu v2.0. Berisi setup, environment configuration, database schema, endpoint API, services, middleware, dan troubleshooting.

---

## 📋 Daftar Isi

1. [Quick Start](#-quick-start)
2. [Instalasi Lengkap](#-instalasi-lengkap)
3. [Environment Variables](#-environment-variables)
4. [Struktur Folder](#-struktur-folder)
5. [Database Schema](#-database-schema)
6. [API Endpoints](#-api-endpoints)
7. [Services](#-services)
8. [Middleware](#-middleware)
9. [Error Handling](#-error-handling)
10. [Troubleshooting](#-troubleshooting)

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup environment variables
cp .env.example .env.local

# 3. Create database PostgreSQL
createdb wisata_db

# 4. Setup database connection in .env.local
DB_HOST=localhost
DB_PORT=5432
DB_NAME=wisata_db
DB_USER=postgres
DB_PASSWORD=your_password

# 5. Run development server
npm run dev

# Server berjalan di http://localhost:5000
```

---

## 📦 Instalasi Lengkap

### Prerequisites

- Node.js v18+ ([Download](https://nodejs.org/))
- npm v8+ atau yarn v1.22+
- PostgreSQL v12+ ([Download](https://www.postgresql.org/))

### Step 1: Persiapan

```bash
cd backend-wisata
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Setup Database

```bash
# Connect ke PostgreSQL
psql -U postgres

# Buat database baru
CREATE DATABASE wisata_db;

# Exit dari psql
\q
```

### Step 4: Setup Environment Variables

Buat file `.env.local`:

```env
# ============================================
# DATABASE CONFIGURATION
# ============================================
DB_HOST=localhost
DB_PORT=5432
DB_NAME=wisata_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password

# ============================================
# SERVER CONFIGURATION
# ============================================
NODE_ENV=development
PORT=5000
API_URL=http://localhost:5000

# ============================================
# AUTHENTICATION
# ============================================
JWT_SECRET=your_very_secure_secret_key_minimum_32_chars
JWT_EXPIRE=7d

# ============================================
# EMAIL SERVICE (Nodemailer)
# ============================================
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password
EMAIL_SERVICE=gmail
EMAIL_FROM=noreply@wisataku.com

# ============================================
# PAYMENT GATEWAY (Midtrans)
# ============================================
MIDTRANS_IS_PRODUCTION=false
MIDTRANS_SERVER_KEY=your_midtrans_server_key
MIDTRANS_CLIENT_KEY=your_midtrans_client_key

# ============================================
# PUSH NOTIFICATIONS (Web Push)
# ============================================
VAPID_EMAIL=mailto:admin@wisataku.com
VAPID_PUBLIC_KEY=your_vapid_public_key
VAPID_PRIVATE_KEY=your_vapid_private_key

# ============================================
# FILE UPLOAD
# ============================================
MAX_FILE_SIZE=5242880
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/webp
UPLOAD_PATH=./src/uploads

# ============================================
# CORS CONFIGURATION
# ============================================
CORS_ORIGIN=http://localhost:5173,http://localhost:3000
```

### Step 5: Run Server

```bash
# Development (dengan auto-reload menggunakan nodemon)
npm run dev

# Production
npm start
```

Server akan berjalan di `http://localhost:5000`

---

## ⚙️ Environment Variables Detail

### Database Variables

| Variable      | Deskripsi         | Contoh    |
| ------------- | ----------------- | --------- |
| `DB_HOST`     | PostgreSQL host   | localhost |
| `DB_PORT`     | PostgreSQL port   | 5432      |
| `DB_NAME`     | Database name     | wisata_db |
| `DB_USER`     | Database user     | postgres  |
| `DB_PASSWORD` | Database password | secret123 |

### Server Variables

| Variable   | Deskripsi    | Contoh                  |
| ---------- | ------------ | ----------------------- |
| `NODE_ENV` | Environment  | development, production |
| `PORT`     | Server port  | 5000                    |
| `API_URL`  | API base URL | http://localhost:5000   |

### Authentication

| Variable     | Deskripsi                    | Panjang Min |
| ------------ | ---------------------------- | ----------- |
| `JWT_SECRET` | Secret key untuk JWT signing | 32 chars    |
| `JWT_EXPIRE` | Token expiration time        | 7d, 24h     |

### Email Service (Gmail)

```env
# 1. Enable 2FA di akun Gmail
# 2. Generate App Password (16 chars)
# 3. Gunakan password tersebut di EMAIL_PASSWORD

EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
EMAIL_SERVICE=gmail
EMAIL_FROM=noreply@wisataku.com
```

### Midtrans Payment

```env
# Development (Sandbox)
MIDTRANS_IS_PRODUCTION=false
MIDTRANS_SERVER_KEY=SB-Mid-server-xxx
MIDTRANS_CLIENT_KEY=SB-Mid-client-xxx

# Production
MIDTRANS_IS_PRODUCTION=true
MIDTRANS_SERVER_KEY=Mid-server-xxx
MIDTRANS_CLIENT_KEY=Mid-client-xxx
```

### VAPID Keys (Push Notifications)

```bash
# Generate VAPID keys (run sekali saja)
node generateVapid.js

# Output akan diberikan
# Copy ke .env.local
```

---

## 📁 Struktur Folder Detail

```
backend-wisata/
│
├── 📄 README.md                           # Dokumentasi
├── 📄 package.json                        # Dependencies
├── 📄 generateVapid.js                    # VAPID key generator
├── 📄 postman_collection.json             # API testing collection
├── 📄 .env.example                        # Environment template
│
├── src/
│   ├── server.js                          # ⚙️ Application entry point
│   │
│   ├── config/                            # 🔧 Configuration
│   │   └── database.js                    └─ Sequelize & PostgreSQL setup
│   │
│   ├── controllers/                       # 💼 Business Logic
│   │   ├── authController.js              ├─ Auth (register, login, forgot password)
│   │   ├── ticketController.js            ├─ Ticket CRUD
│   │   ├── destinationController.js       ├─ Destination CRUD
│   │   ├── jelajahiController.js          ├─ Jelajahi CRUD
│   │   ├── bannerController.js            ├─ Banner CRUD
│   │   ├── orderController.js             ├─ Order management
│   │   ├── paymentController.js           ├─ Payment & webhook handling
│   │   ├── adminController.js             ├─ Admin dashboard & scan
│   │   ├── uploadController.js            ├─ File upload & image processing
│   │   ├── notificationController.js      ├─ Push notifications
│   │   ├── mailController.js              ├─ Email operations
│   │   ├── offlineSaleController.js       ├─ Offline sales tracking
│   │   ├── reportController.js            ├─ Report generation
│   │   └── (more controllers)             └─ ...
│   │
│   ├── models/                            # 📊 Sequelize Models
│   │   ├── User.js                        ├─ User account model
│   │   ├── TicketPackage.js               ├─ Ticket package model
│   │   ├── Destination.js                 ├─ Destination model
│   │   ├── Jelajahi.js                    ├─ Jelajahi (local place) model
│   │   ├── Banner.js                      ├─ Banner/event model
│   │   ├── Order.js                       ├─ Order model
│   │   ├── PushSubscription.js            ├─ Push subscription model
│   │   ├── PasswordResetOtp.js            ├─ OTP reset password model
│   │   ├── OfflineDailySale.js            ├─ Offline sales model
│   │   └── (more models)                  └─ ...
│   │
│   ├── routes/                            # 🛣️ API Routes
│   │   ├── authRoutes.js                  ├─ /api/auth routes
│   │   ├── ticketRoutes.js                ├─ /api/tickets routes
│   │   ├── destinationRoutes.js           ├─ /api/destinations routes
│   │   ├── jelajahiRoutes.js              ├─ /api/jelajahi routes
│   │   ├── bannerRoutes.js                ├─ /api/banners routes
│   │   ├── orderRoutes.js                 ├─ /api/orders routes
│   │   ├── paymentRoutes.js               ├─ /api/payments routes
│   │   ├── adminRoutes.js                 ├─ /api/admin routes
│   │   ├── uploadRoutes.js                ├─ /api/uploads routes
│   │   ├── notificationRoutes.js          ├─ /api/notifications routes
│   │   ├── mailRoutes.js                  ├─ /api/mail routes
│   │   ├── offlineSaleRoutes.js           ├─ /api/offline-sales routes
│   │   ├── reportRoutes.js                ├─ /api/reports routes
│   │   └── (more routes)                  └─ ...
│   │
│   ├── middleware/                        # 🛡️ Middleware Functions
│   │   ├── authMiddleware.js              ├─ JWT verification & protection
│   │   ├── adminMiddleware.js             ├─ Admin role authorization
│   │   ├── errorMiddleware.js             ├─ Error handling
│   │   ├── uploadMiddleware.js            ├─ File upload validation
│   │   ├── validateMiddleware.js          ├─ Input validation
│   │   └── (more middleware)              └─ ...
│   │
│   ├── services/                          # 🔌 Business Services
│   │   ├── api.js                         ├─ Axios instance
│   │   ├── paymentService.js              ├─ Midtrans integration
│   │   ├── emailService.js                ├─ Email sending (Nodemailer)
│   │   ├── notificationService.js         ├─ Push notifications (web-push)
│   │   ├── qrService.js                   ├─ QR code generation & validation
│   │   ├── imageService.js                ├─ Image processing (Sharp)
│   │   └── (more services)                └─ ...
│   │
│   ├── validations/                       # ✅ Input Validation
│   │   ├── authValidation.js              ├─ Auth validations
│   │   ├── orderValidation.js             ├─ Order validations
│   │   └── (more validations)             └─ ...
│   │
│   ├── utils/                             # 🛠️ Utility Functions
│   │   ├── errorHandler.js                ├─ Error handling utilities
│   │   ├── responseHandler.js             ├─ Response formatting
│   │   ├── validators.js                  ├─ Validation helpers
│   │   └── (more utils)                   └─ ...
│   │
│   └── uploads/                           # 📦 Uploaded Files Storage
│       ├── avatars/                       ├─ User avatars
│       ├── banners/                       ├─ Banner images
│       ├── destinations/                  ├─ Destination images
│       ├── jelajahi/                      ├─ Jelajahi images
│       ├── tickets/                       ├─ Ticket images
│       └── temp/                          └─ Temporary files
│
└── node_modules/                          # Dependencies (auto-created)
```

---

## 🗄️ Database Schema

### User Model

```javascript
{
  id: UUID PRIMARY KEY,
  name: STRING,
  email: STRING UNIQUE,
  password: STRING (hashed with bcryptjs),
  role: ENUM ['USER', 'ADMIN'] DEFAULT 'USER',
  avatar: STRING | null (URL path),
  phone: STRING | null,
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### TicketPackage Model

```javascript
{
  id: UUID PRIMARY KEY,
  title: STRING (contoh: "Tiket Reguler"),
  location: STRING,
  price: INTEGER,
  facilities: JSONB (contoh: ["Makan", "Asuransi"]),
  description: TEXT,
  image: JSONB {
    alt: STRING,
    webp: STRING (URL),
    jpeg: STRING (URL),
    srcset: STRING,
    sizes: STRING
  },
  isActive: BOOLEAN DEFAULT true,
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### Order Model

```javascript
{
  id: UUID PRIMARY KEY,
  userId: UUID | null FOREIGN KEY (User),
  refType: ENUM ['ticket', 'destination', 'banner', 'jelajahi'],
  refId: UUID (Foreign key ke model sesuai refType),
  qty: INTEGER,
  title: STRING,
  location: STRING,
  price: INTEGER (harga satuan),
  total: INTEGER (price * qty),
  visitDate: DATEONLY,
  visitTime: TIME | null,
  status: ENUM ['PENDING', 'PAID', 'USED', 'CANCELLED'] DEFAULT 'PENDING',
  paymentStatus: ENUM ['UNPAID', 'PAID', 'FAILED', 'EXPIRED'] DEFAULT 'UNPAID',
  qrToken: TEXT UNIQUE | null,
  inclusions: JSONB,
  image: JSONB,
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### Destination Model

```javascript
{
  id: UUID PRIMARY KEY,
  name: STRING,
  category: STRING (Pantai, Pegunungan, Kota, etc),
  rating: DECIMAL(2,1),
  priceRange: STRING (contoh: "100k-500k"),
  distance: STRING (contoh: "5 km"),
  location: STRING (alamat lengkap),
  tags: JSONB (contoh: ["Family-friendly", "Photography"]),
  description: TEXT,
  image: JSONB,
  isActive: BOOLEAN DEFAULT true,
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### Jelajahi Model

```javascript
{
  id: UUID PRIMARY KEY,
  type: STRING DEFAULT 'jelajahi',
  name: STRING,
  lokasi: STRING,
  contact: STRING (nomor telepon),
  sosialMedia: JSONB {
    instagram: STRING | null,
    facebook: STRING | null,
    website: STRING | null
  },
  category: STRING (Kafe, Restoran, Dessert, etc),
  description: TEXT,
  image: JSONB,
  isActive: BOOLEAN DEFAULT true,
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### Banner Model

```javascript
{
  id: UUID PRIMARY KEY,
  title: STRING,
  location: STRING,
  description: TEXT,
  date: DATE,
  startTime: TIME,
  endTime: TIME,
  duration: STRING,
  price: INTEGER,
  facilities: JSONB,
  image: JSONB,
  isActive: BOOLEAN DEFAULT true,
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

---

## 🔌 API Endpoints

### Authentication Routes (`POST /api/auth/...`)

| Method | Endpoint           | Body                        | Response           |
| ------ | ------------------ | --------------------------- | ------------------ |
| POST   | `/register`        | `{name, email, password}`   | `{token, user}`    |
| POST   | `/login`           | `{email, password}`         | `{token, user}`    |
| GET    | `/me`              | -                           | `{user}`           |
| POST   | `/forgot-password` | `{email}`                   | `{message, token}` |
| POST   | `/reset-password`  | `{email, otp, newPassword}` | `{message}`        |

### Ticket Routes (`/api/tickets`)

| Method | Endpoint | Auth    | Body                                                | Purpose                |
| ------ | -------- | ------- | --------------------------------------------------- | ---------------------- |
| GET    | `/`      | ❌      | -                                                   | List semua tiket aktif |
| GET    | `/:id`   | ❌      | -                                                   | Detail tiket           |
| POST   | `/`      | 👤Admin | `{title, location, price, facilities, description}` | Buat tiket             |
| PUT    | `/:id`   | 👤Admin | (same)                                              | Update tiket           |
| DELETE | `/:id`   | 👤Admin | -                                                   | Hapus tiket            |

### Order Routes (`/api/orders`)

| Method | Endpoint      | Auth    | Body                                          | Purpose           |
| ------ | ------------- | ------- | --------------------------------------------- | ----------------- |
| POST   | `/`           | ❌/✅   | `{refType, refId, qty, visitDate, visitTime}` | Buat order        |
| GET    | `/me`         | ✅      | -                                             | List order user   |
| GET    | `/:id`        | ✅/👤   | -                                             | Detail order      |
| GET    | `/:id/ticket` | ❌/✅   | `{claimToken}`                                | Get QR code       |
| PUT    | `/:id/claim`  | ❌/✅   | `{guestName, guestEmail, claimToken}`         | Claim guest order |
| DELETE | `/:id`        | 👤Admin | -                                             | Hapus order       |

### Payment Routes (`/api/payments`)

| Method | Endpoint           | Auth  | Body              | Purpose                   |
| ------ | ------------------ | ----- | ----------------- | ------------------------- |
| POST   | `/create`          | ❌/✅ | `{orderId}`       | Buat transaksi Midtrans   |
| POST   | `/notification`    | ❌    | (webhook payload) | Handle payment webhook    |
| GET    | `/status/:orderId` | ✅/👤 | -                 | Cek status pembayaran     |
| POST   | `/sync/:orderId`   | ✅/👤 | -                 | Sync status dari Midtrans |

### Admin Routes (`/api/admin`)

| Method | Endpoint     | Auth    | Purpose                    |
| ------ | ------------ | ------- | -------------------------- |
| GET    | `/dashboard` | 👤Admin | Get analytics & statistics |
| POST   | `/scan`      | 👤Admin | Validate & scan QR ticket  |
| GET    | `/users`     | 👤Admin | List semua users           |
| PUT    | `/users/:id` | 👤Admin | Update user                |
| DELETE | `/users/:id` | 👤Admin | Delete user                |

### Upload Routes (`/api/uploads`)

| Method | Endpoint             | Auth    | Purpose                            |
| ------ | -------------------- | ------- | ---------------------------------- |
| POST   | `/:folder`           | 👤Admin | Upload image (compress & optimize) |
| GET    | `/:folder/:filename` | ❌      | Serve image                        |

Valid folders: `avatars`, `banners`, `destinations`, `jelajahi`, `tickets`

---

## 🔧 Services

### Payment Service (`paymentService.js`)

```javascript
// Midtrans integration
- createSnapTransaction(orderId) → Snap token & redirect URL
- handleWebhookNotification(notification) → Update order status
- getTransactionStatus(orderId) → Check payment status
```

### Email Service (`emailService.js`)

```javascript
// Nodemailer integration
- verifyConnection() → Test email connection
- sendRegistrationEmail(user)
- sendOrderConfirmation(order)
- sendPaymentConfirmation(order)
- sendPasswordResetEmail(email, otp)
- sendGuestTicketEmail(order)
```

### Notification Service (`notificationService.js`)

```javascript
// Web-Push integration
-sendPushNotification(userId, title, options) -
  sendToMultiple(userIds, title, options) -
  sendTestNotification(userId);
```

### QR Service (`qrService.js`)

```javascript
// QR code generation & validation
- generateQRToken(orderId) → JWT token
- verifyQRToken(token) → Decoded payload
- generateQRImage(qrToken) → Base64 image
- validateQRTicket(qrToken) → Validate & check validity
```

### Image Service (`imageService.js`)

```javascript
// Sharp integration
- compressImage(buffer) → Compressed buffer
- generateResponsiveImages(buffer) → {webp, jpeg}
- generateSrcSet(filename) → Responsive srcset
- validateImage(file) → Check type & size
```

---

## 🛡️ Middleware

### Auth Middleware

```javascript
// Protect - Must be logged in
protect(req, res, next);

// Optional protect - Can be logged in or not
optionalProtect(req, res, next);

// Admin only - Must be admin
adminOnly(req, res, next);
```

### Upload Middleware

```javascript
// Validate file upload
validateUpload(req, res, next);

// Set upload destination
uploadDestination(folder);
```

### Error Middleware

```javascript
// Global error handler
errorHandler(err, req, res, next);
```

---

## ⚠️ Error Handling

### Error Response Format

```javascript
{
  success: false,
  message: "Error description",
  data: null,
  errors: [
    { field: "email", message: "Email sudah terdaftar" }
  ]
}
```

### HTTP Status Codes

| Code | Arti         | Contoh             |
| ---- | ------------ | ------------------ |
| 200  | OK           | Berhasil           |
| 201  | Created      | Resource dibuat    |
| 400  | Bad Request  | Input invalid      |
| 401  | Unauthorized | Tidak login        |
| 403  | Forbidden    | Tidak authorized   |
| 404  | Not Found    | Resource tidak ada |
| 500  | Server Error | Error internal     |

---

## 🔍 Testing API

### Postman Collection

File `postman_collection.json` tersedia untuk testing semua endpoints.

**Import ke Postman**:

1. Open Postman
2. File → Import → pilih `postman_collection.json`
3. Set environment variables (baseUrl, token, dll)
4. Run requests

### cURL Example

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Get tickets (dengan token)
curl -X GET http://localhost:5000/api/tickets \
  -H "Authorization: Bearer <your_token>"
```

---

## 🐛 Troubleshooting

### Database Connection Error

**Problem**: "Cannot connect to database"
**Solution**:

1. Pastikan PostgreSQL running: `psql -U postgres`
2. Database sudah dibuat: `CREATE DATABASE wisata_db;`
3. Check `.env.local` credentials
4. Restart server setelah fix

### JWT Token Invalid

**Problem**: "Invalid token" atau "Token expired"
**Solution**:

1. Login ulang untuk dapat token baru
2. Check JWT_SECRET di backend match dengan frontend
3. Check token expiration time

### Email Not Sending

**Problem**: "Email service error"
**Solution**:

1. Pastikan Gmail 2FA enabled
2. Generate App Password baru (16 chars)
3. Gunakan password tersebut, bukan password Gmail biasa
4. Test connection: `POST /api/mail/test-connection`

### Payment Webhook Not Received

**Problem**: "Order status not updated after payment"
**Solution**:

1. Check Midtrans configuration (server key, client key)
2. Set webhook URL di Midtrans dashboard
3. Check server logs untuk webhook payload
4. Test dengan `POST /api/payments/notification`

### Image Upload Failing

**Problem**: "Upload error" atau "File too large"
**Solution**:

1. Check MAX_FILE_SIZE di `.env.local` (default: 5MB)
2. Ensure upload folder writable: `chmod -R 755 src/uploads`
3. Check allowed file types (jpeg, png, webp)
4. Test upload dengan Postman

### CORS Error

**Problem**: "Access to XMLHttpRequest blocked by CORS"
**Solution**:

1. Check CORS_ORIGIN di `.env.local`
2. Add frontend URL: `CORS_ORIGIN=http://localhost:5173`
3. Restart server

---

## 📚 Resources

- [Express Docs](https://expressjs.com/)
- [Sequelize Docs](https://sequelize.org/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Midtrans API Docs](https://docs.midtrans.com/)
- [Nodemailer Docs](https://nodemailer.com/)

---

**Last Updated**: 17 Juni 2026  
**Version**: 2.0.0
