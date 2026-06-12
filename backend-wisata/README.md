# Backend WisataKu — API Server (v2.0)

Dokumentasi lengkap dan updated untuk backend `WisataKu` v2.0. Berisi: setup, environment variables, database schema lengkap, endpoint API komprehensif, fitur yang sudah diimplementasikan, layanan (payment/QR/email/notification), dan troubleshooting.

---

## 🚀 Quick Start

1. Install dependencies:

```bash
cd backend-wisata
npm install
```

2. Setup file `.env` (lihat bagian Environment Variables).
3. Buat database PostgreSQL (contoh: `wisata_db`).
4. Jalankan server:

```bash
# Development (dengan auto-reload)
npm run dev

# Production
npm start
```

5. API tersedia di `http://localhost:5000` (default).

---

## ⚙️ Environment Variables yang Diperlukan

### Minimal Configuration

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=wisata_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password

# Server
NODE_ENV=development
PORT=5000

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here

# Email Service (Nodemailer)
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password
EMAIL_SERVICE=gmail
EMAIL_FROM=noreply@wisataku.com
```

### Optional Configuration (untuk fitur tambahan)

```env
# Payment Gateway (Midtrans)
MIDTRANS_IS_PRODUCTION=false
MIDTRANS_SERVER_KEY=your_midtrans_server_key
MIDTRANS_CLIENT_KEY=your_midtrans_client_key

# Push Notifications (Web Push)
VAPID_EMAIL=mailto:admin@wisataku.com
VAPID_PUBLIC_KEY=your_vapid_public_key
VAPID_PRIVATE_KEY=your_vapid_private_key

# Image Upload
MAX_FILE_SIZE=5242880
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/webp
```

---

## 📦 Dependensi Utama

### Production Dependencies

| Package | Version | Fungsi |
|---------|---------|--------|
| `express` | ^5.2.1 | Web framework |
| `sequelize` | ^6.37.7 | ORM untuk database |
| `pg` | ^8.20.0 | PostgreSQL driver |
| `jsonwebtoken` | ^9.0.3 | JWT authentication |
| `bcryptjs` | ^3.0.3 | Password hashing |
| `multer` | ^2.1.1 | File upload handling |
| `sharp` | ^0.34.5 | Image compression & optimization |
| `qrcode` | ^1.5.4 | QR code generation |
| `nodemailer` | ^8.0.10 | Email sending service |
| `web-push` | ^3.6.7 | Push notification service |
| `midtrans-client` | ^1.4.3 | Midtrans payment integration |
| `exceljs` | ^4.4.0 | Excel file generation |
| `express-validator` | ^7.3.2 | Input validation |
| `uuid` | ^13.0.2 | UUID generation |
| `cors` | ^2.8.6 | CORS middleware |
| `dotenv` | ^17.3.1 | Environment variables loader |
| `pg-hstore` | ^2.3.4 | JSONB support untuk PostgreSQL |

### Development Dependencies

- `nodemon` ^3.1.14 — Auto-restart server on code changes

---

## 🗄️ Database Schema (Model Lengkap)

### Order (Order Penjualan)

```javascript
{
  id: UUID (Primary Key),
  userId: UUID | null (Referensi User, null untuk guest order),
  refType: ENUM ['ticket', 'destination', 'banner', 'jelajahi'],
  refId: UUID (Referensi ke TicketPackage/Destination/Banner/Jelajahi),
  qty: INTEGER (Jumlah tiket),
  title: STRING (Nama produk),
  location: STRING (Lokasi),
  price: INTEGER (Harga satuan),
  total: INTEGER (Total = price * qty),
  visitDate: DATEONLY (Tanggal kunjungan),
  visitTime: TIME (Jam kunjungan, optional),
  status: ENUM ['PENDING', 'PAID', 'USED', 'CANCELLED'],
  paymentStatus: ENUM ['UNPAID', 'PAID', 'FAILED', 'EXPIRED'],
  qrToken: TEXT UNIQUE | null (JWT token untuk QR, diisi setelah pembayaran),
  inclusions: JSONB (Fasilitas/keuntungan),
  image: JSONB (Struktur: {alt, webp, jpeg, srcset, sizes}),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### TicketPackage (Paket Tiket Wisata)

```javascript
{
  id: UUID (Primary Key),
  title: STRING (Nama paket, contoh: "Tiket Reguler"),
  location: STRING (Lokasi wisata),
  price: INTEGER (Harga tiket),
  facilities: JSONB (Fasilitas, contoh: ["Makan", "Asuransi"]),
  description: TEXT (Deskripsi lengkap),
  image: JSONB (Struktur gambar responsive),
  isActive: BOOLEAN (default: true),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### Destination (Destinasi Wisata)

```javascript
{
  id: UUID (Primary Key),
  name: STRING (Nama destinasi),
  category: STRING (Kategori: Pantai, Pegunungan, Kota, dll),
  rating: DECIMAL (Rating 1-5),
  priceRange: STRING (Contoh: "100k-500k"),
  distance: STRING (Jarak dari pusat kota),
  location: STRING (Alamat lengkap),
  tags: JSONB (Tags: ["Family-friendly", "Photography"]),
  description: TEXT (Deskripsi),
  image: JSONB (Struktur gambar responsive),
  isActive: BOOLEAN (default: true),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### Jelajahi (Tempat Kuliner/Wisata Lokal)

```javascript
{
  id: UUID (Primary Key),
  type: STRING (default: "jelajahi"),
  name: STRING (Nama tempat),
  lokasi: STRING (Lokasi/alamat),
  contact: STRING (Nomor telepon),
  sosialMedia: JSONB (Links: {instagram, facebook, website}),
  category: STRING (Kategori: Kafe, Restoran, Dessert, dll),
  description: TEXT (Deskripsi),
  image: JSONB (Struktur gambar responsive),
  isActive: BOOLEAN (default: true),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### Banner (Event/Promosi)

```javascript
{
  id: UUID (Primary Key),
  title: STRING (Judul event),
  location: STRING (Lokasi event),
  description: TEXT (Deskripsi),
  date: DATE (Tanggal event),
  startTime: TIME (Jam mulai),
  endTime: TIME (Jam selesai),
  duration: STRING (Durasi, contoh: "2 jam"),
  price: INTEGER (Harga tiket event),
  facilities: JSONB (Fasilitas),
  image: JSONB (Struktur gambar responsive),
  isActive: BOOLEAN (default: true),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### User (Pengguna Aplikasi)

```javascript
{
  id: UUID (Primary Key),
  name: STRING,
  email: STRING UNIQUE,
  password: STRING (Hashed dengan bcrypt),
  role: ENUM ['USER', 'ADMIN'] (default: 'USER'),
  avatar: STRING | null (URL atau path),
  phone: STRING | null,
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### PushSubscription (Push Notification Subscription)

```javascript
{
  id: UUID (Primary Key),
  userId: UUID FOREIGN KEY,
  endpoint: STRING UNIQUE (Push endpoint dari browser),
  keys: JSONB (Auth & p256dh keys untuk enkripsi),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

### PasswordResetOtp (OTP Reset Password)

```javascript
{
  id: UUID (Primary Key),
  email: STRING,
  otp: STRING (6-digit OTP),
  expiresAt: TIMESTAMP,
  createdAt: TIMESTAMP
}
```

### OfflineDailySale (Penjualan Offline Harian)

```javascript
{
  id: UUID (Primary Key),
  salesDate: DATEONLY UNIQUE (Tanggal penjualan),
  cashAmount: INTEGER (Jumlah tunai, default: 0),
  qrisAmount: INTEGER (Jumlah QRIS, default: 0),
  transferAmount: INTEGER (Jumlah transfer bank, default: 0),
  otherAmount: INTEGER (Jumlah lainnya, default: 0),
  notes: TEXT (Catatan tambahan),
  createdAt: TIMESTAMP,
  updatedAt: TIMESTAMP
}
```

> **Catatan**: Semua model menggunakan `timestamps: true` sehingga `createdAt` & `updatedAt` otomatis tersedia.

---

## 🔌 Endpoint API (Lengkap)

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Auth | Body | Response |
|--------|----------|------|------|----------|
| POST | `/register` | ❌ | `{name, email, password}` | `{token, user}` |
| POST | `/login` | ❌ | `{email, password}` | `{token, user}` |
| GET | `/me` | ✅ | - | `{user}` |
| POST | `/forgot-password` | ❌ | `{email}` | `{message}` |
| POST | `/reset-password` | ❌ | `{email, otp, newPassword}` | `{message}` |

### Ticket Routes (`/api/tickets`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| GET | `/` | ❌ | - | List semua tiket aktif |
| GET | `/:id` | ❌ | - | Detail tiket |
| POST | `/` | 👤 Admin | `{title, location, price, facilities, description, image}` | Buat tiket baru |
| PUT | `/:id` | 👤 Admin | (same as POST) | Update tiket |
| DELETE | `/:id` | 👤 Admin | - | Hapus tiket (soft delete) |

### Destination Routes (`/api/destinations`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| GET | `/` | ❌ | - | List destinasi aktif |
| GET | `/:id` | ❌ | - | Detail destinasi |
| POST | `/` | 👤 Admin | `{name, category, rating, priceRange, distance, location, tags, description, image}` | Buat destinasi |
| PUT | `/:id` | 👤 Admin | (same) | Update destinasi |
| DELETE | `/:id` | 👤 Admin | - | Hapus destinasi |

### Jelajahi Routes (`/api/jelajahi`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| GET | `/` | ❌ | - | List jelajahi aktif (kuliner, wisata, dll) |
| GET | `/:id` | ❌ | - | Detail jelajahi |
| POST | `/` | 👤 Admin | `{name, lokasi, contact, sosialMedia, category, description, image}` | Buat jelajahi |
| PUT | `/:id` | 👤 Admin | (same) | Update jelajahi |
| DELETE | `/:id` | 👤 Admin | - | Hapus jelajahi |

### Banner Routes (`/api/banners`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| GET | `/` | ❌ | - | List banner aktif |
| GET | `/:id` | ❌ | - | Detail banner |
| POST | `/` | 👤 Admin | `{title, location, description, date, startTime, endTime, duration, price, facilities, image}` | Buat banner |
| PUT | `/:id` | 👤 Admin | (same) | Update banner |
| DELETE | `/:id` | 👤 Admin | - | Hapus banner |

### Order Routes (`/api/orders`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| POST | `/` | ❌/✅ | `{refType, refId, qty, visitDate, visitTime}` | Buat order baru (status PENDING) |
| GET | `/me` | ✅ | - | List order milik user login |
| GET | `/:id` | ✅/👤 | - | Detail order (akses owner/admin) |
| PUT | `/:id/claim` | ❌/✅ | `{guestEmail}` | Claim guest order ke user account |
| DELETE | `/:id` | 👤 Admin | - | Hapus order |

**Request Contoh POST `/api/orders`**:
```json
{
  "refType": "ticket",
  "refId": "550e8400-e29b-41d4-a716-446655440000",
  "qty": 2,
  "visitDate": "2026-12-25",
  "visitTime": "10:00"
}
```

### Payment Routes (`/api/payments`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| POST | `/create` | ❌/✅ | `{orderId}` | Buat transaksi Midtrans, return snapToken |
| POST | `/notification` | ❌ | (dari Midtrans webhook) | Handle payment webhook |
| GET | `/status/:orderId` | ✅ | - | Cek status pembayaran order |

**Response Contoh**:
```json
{
  "success": true,
  "data": {
    "orderId": "...",
    "snapToken": "...",
    "snapRedirectUrl": "https://app.sandbox.midtrans.com/snap/v2/vtweb/...",
    "paymentStatus": "UNPAID"
  }
}
```

### Admin Routes (`/api/admin`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| GET | `/dashboard` | 👤 Admin | - | Dashboard analytics |
| POST | `/scan` | 👤 Admin | `{qrToken}` | Validasi & scan tiket |
| GET | `/users` | 👤 Admin | - | List semua pengguna |
| PUT | `/users/:id` | 👤 Admin | `{role, ...}` | Update pengguna |
| DELETE | `/users/:id` | 👤 Admin | - | Hapus pengguna |

**Request & Response POST `/api/admin/scan`**:

Request:
```json
{
  "qrToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Response (success):
```json
{
  "success": true,
  "message": "Tiket valid, silakan masuk",
  "data": {
    "orderId": "...",
    "title": "Tiket Reguler",
    "visitDate": "2026-12-25",
    "guestName": "Budi Santoso",
    "status": "USED",
    "updatedAt": "2026-12-25T10:15:00Z"
  }
}
```

### Upload Routes (`/api/uploads`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| POST | `/:folder` | 👤 Admin | FormData (file) | Upload gambar (compress & optimize) |
| GET | `/:folder/:filename` | ❌ | - | Serve uploaded image |

Folder yang valid: `avatars`, `banners`, `destinations`, `jelajahi`, `tickets`

**Fitur Upload**:
- Compress image dengan sharp
- Generate multiple formats (webp, jpeg)
- Responsive srcset generation
- Validate file type & size

### Upload Routes (`/api/uploads`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| POST | `/:folder` | 👤 Admin | FormData (file) | Upload gambar |

### Notification Routes (`/api/notifications`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| POST | `/subscribe` | ✅ | `{subscription}` | Subscribe ke push notifications |
| POST | `/test` | ✅ | - | Kirim test notification |

### Mail Routes (`/api/mail`)

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/test-connection` | 👤 Admin | Test koneksi email |
| POST | `/send-guest-ticket` | 👤 Admin | Kirim tiket ke email guest |

### Offline Sales Routes (`/api/offline-sales`)

| Method | Endpoint | Auth | Body | Purpose |
|--------|----------|------|------|---------|
| GET | `/` | 👤 Admin | - | List penjualan offline |
| POST | `/` | 👤 Admin | `{salesDate, cashAmount, qrisAmount, transferAmount, otherAmount, notes}` | Record penjualan offline |
| PUT | `/:id` | 👤 Admin | (same) | Update penjualan |
| DELETE | `/:id` | 👤 Admin | - | Hapus penjualan |

### Report Routes (`/api/reports`)

| Method | Endpoint | Auth | Query | Purpose |
|--------|----------|------|-------|---------|
| GET | `/sales` | 👤 Admin | `?type=daily&date=2026-12-25` | Generate laporan penjualan |
| POST | `/export-excel` | 👤 Admin | `{type, date, ...}` | Export laporan ke Excel |

---

## 🔧 Services (Layanan Internal)

### QR Service (`src/services/qrService.js`)

- **generateQRToken()** - Generate JWT token untuk QR
- **verifyQRToken()** - Verify dan decode JWT token
- **generateQRImage()** - Generate QR code image (SVG/PNG/Data URL)

### Payment Service (`src/services/paymentService.js`)

- **createSnapTransaction()** - Buat Snap transaction di Midtrans
- **handleWebhookNotification()** - Handle payment notification dari Midtrans
- **getTransactionStatus()** - Cek status transaksi

### Email Service (`src/services/emailService.js`)

- **verifyMailConnection()** - Test koneksi email
- **sendGuestTicketEmail()** - Kirim tiket ke email guest
- **sendOrderConfirmation()** - Kirim konfirmasi order
- **sendPasswordResetEmail()** - Kirim OTP reset password

### Notification Service (`src/services/notificationService.js`)

- **sendPushNotification()** - Kirim push notification
- **sendTestNotification()** - Kirim test notification

### Image Service (`src/services/imageService.js`)

- **compressImage()** - Compress image dengan sharp
- **generateResponsiveImages()** - Generate webp + jpeg variants
- **generateSrcSet()** - Generate responsive srcset

### API Service (`src/services/api.js`)

- Axios instance dengan base configuration
- Interceptors untuk error handling

---

## 🛡️ Middleware

### Auth Middleware (`src/middleware/authMiddleware.js`)

- `protect()` — Verifikasi JWT, wajib login
- `optionalProtect()` — Verifikasi JWT jika ada, tapi tidak wajib
- `adminOnly()` — Verifikasi admin role

### Upload Middleware (`src/middleware/uploadMiddleware.js`)

- Multer configuration
- File size limit (default: 5MB)
- Allowed MIME types (JPEG, PNG, WebP)

### Error Middleware (`src/middleware/errorMiddleware.js`)

- `errorHandler()` — Central error handling
- Consistent error response format

### Validation Middleware (`src/middleware/validateMiddleware.js`)

- Input validation menggunakan express-validator
- Sanitization & normalization

---

## 📊 Fitur yang Sudah Diimplementasikan

### ✅ Core Features

- [x] User registration & login (JWT auth)
- [x] CRUD untuk Ticket Package, Destination, Banner, Jelajahi
- [x] Create order dengan berbagai tipe produk (ticket, destination, banner, jelajahi)
- [x] Payment integration (Midtrans Snap)
- [x] QR token generation & verification
- [x] Admin scan untuk validasi tiket
- [x] Image upload dengan compression & responsive handling
- [x] Database persistence dengan Sequelize & PostgreSQL

### ✅ Advanced Features

- [x] Email service (Nodemailer) untuk notifikasi
- [x] Push notification subscription & delivery (web-push)
- [x] Password reset dengan OTP
- [x] Admin user management
- [x] Offline sales tracking (cash, QRIS, transfer, etc)
- [x] Report generation dalam format Excel
- [x] Image optimization (sharp) dengan multiple formats

### 🚧 Features dalam Development

- [ ] SMS notifications
- [ ] Enhanced analytics & reporting
- [ ] Rate limiting & API throttling
- [ ] Advanced search & filtering

---

## 🧪 Testing & Development

### Menjalankan Server

```bash
# Development dengan auto-reload
npm run dev

# Production
npm start
```

### Manual Testing dengan Postman/cURL

Contoh create order:

```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "refType": "ticket",
    "refId": "550e8400-e29b-41d4-a716-446655440000",
    "qty": 2,
    "visitDate": "2026-12-25"
  }'
```

Contoh admin scan:

```bash
curl -X POST http://localhost:5000/api/admin/scan \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "qrToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }'
```

---

## 🔍 Struktur Folder

```
backend-wisata/
├── src/
│   ├── config/
│   │   └── database.js          # Sequelize configuration
│   ├── models/                  # Database models
│   │   ├── User.js
│   │   ├── Order.js
│   │   ├── TicketPackage.js
│   │   ├── Destination.js
│   │   ├── Jelajahi.js
│   │   ├── Banner.js
│   │   ├── OfflineDailySale.js
│   │   ├── PushSubscription.js
│   │   └── PasswordResetOtp.js
│   ├── controllers/             # Business logic
│   │   ├── authController.js
│   │   ├── ticketController.js
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   ├── adminController.js
│   │   ├── jelajahiController.js
│   │   ├── offlineSaleController.js
│   │   ├── reportController.js
│   │   ├── mailController.js
│   │   └── ...
│   ├── routes/                  # Route definitions
│   │   ├── authRoutes.js
│   │   ├── ticketRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── adminRoutes.js
│   │   └── ...
│   ├── middleware/              # Express middleware
│   │   ├── authMiddleware.js
│   │   ├── uploadMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── validateMiddleware.js
│   ├── services/                # Utility services
│   │   ├── qrService.js
│   │   ├── paymentService.js
│   │   ├── emailService.js
│   │   ├── notificationService.js
│   │   ├── imageService.js
│   │   └── api.js
│   ├── validations/             # Input validation schemas
│   │   └── authValidation.js
│   ├── uploads/                 # File storage
│   │   ├── avatars/
│   │   ├── banners/
│   │   ├── destinations/
│   │   ├── jelajahi/
│   │   ├── temp/
│   │   └── tickets/
│   ├── utils/                   # Utility functions
│   └── server.js                # Express app & startup
├── package.json
├── .env.example
└── README.md
```

---

## ⚠️ Troubleshooting

### Database Connection Issues

**Error**: `ECONNREFUSED: Connection refused at 127.0.0.1:5432`

**Solution**:
- Pastikan PostgreSQL sudah running
- Check DB_HOST, DB_PORT, DB_USER, DB_PASSWORD di .env
- Pastikan database `wisata_db` sudah dibuat

### JWT Token Invalid

**Error**: `Token tidak valid` atau `TokenExpiredError`

**Solution**:
- Check JWT_SECRET di .env
- Pastikan token dalam header: `Authorization: Bearer <token>`
- Regenerate token dengan login ulang

### Email Service Error

**Error**: `Koneksi email gagal`

**Solution**:
- Check EMAIL_USER & EMAIL_PASSWORD di .env
- Untuk Gmail, gunakan App-Specific Password (bukan password account biasa)
- Enable "Less secure app access" di Google Account

### Image Upload Error

**Error**: `File size exceeds limit` atau `Invalid file type`

**Solution**:
- Check MAX_FILE_SIZE di .env (default: 5MB = 5242880 bytes)
- Hanya JPEG, PNG, WebP yang diizinkan
- Compress image sebelum upload

### Midtrans Webhook Not Working

**Error**: Pembayaran tidak update di database

**Solution**:
- Pastikan MIDTRANS_SERVER_KEY benar
- Untuk testing lokal, gunakan ngrok: `ngrok http 5000`
- Set webhook URL di Midtrans dashboard ke `https://your-ngrok-url/api/payments/notification`
- Check firewall rules

---

## 🔐 Security Notes

1. **Never commit .env file** - gunakan .env.example sebagai template
2. **JWT_SECRET harus strong** - minimal 32 karakter random
3. **HTTPS only for production** - jangan kirim token via HTTP
4. **Rate limiting** - implement di production (belum ada di v2.0)
5. **Input validation** - gunakan express-validator di semua endpoint
6. **SQL Injection** - Sequelize ORM sudah prevent ini, don't use raw queries

---

## 📚 Referensi

- Express: https://expressjs.com/
- Sequelize: https://sequelize.org/
- JWT: https://jwt.io/
- Midtrans: https://docs.midtrans.com/
- Nodemailer: https://nodemailer.com/
- Web Push: https://github.com/web-push-libs/web-push
- Sharp: https://sharp.pixelplumbing.com/

---

**Last Updated**: 2026-06-05
**Version**: v2.0
**Status**: Production Ready ✅
