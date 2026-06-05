# Backend WisataKu — API Server (Lengkap)

Dokumentasi terperinci untuk backend `WisataKu`. Berisi: skema model, daftar endpoint lengkap dengan metode dan kebutuhan autentikasi, fitur yang sudah diimplementasikan, layanan (payment/QR/notification), serta instruksi setup singkat.

## Quick Start

1. Masuk ke folder backend:

```bash
cd backend-wisata
npm install
```

2. Siapkan file `.env` (lihat bagian Environment Variables).
3. Buat database PostgreSQL (contoh `wisata_db`).
4. Jalankan server (development):

```bash
npm start
```

5. API tersedia di `http://localhost:5000` (default).

## Environment Variables yang diperlukan

Minimal:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=wisata_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password
NODE_ENV=development
PORT=5000
JWT_SECRET=your_jwt_secret
```

Tambahan (opsional/untuk fitur tertentu):

```
MIDTRANS_IS_PRODUCTION=false
MIDTRANS_SERVER_KEY=your_midtrans_server_key
MIDTRANS_CLIENT_KEY=your_midtrans_client_key
VAPID_EMAIL=mailto:you@example.com
VAPID_PUBLIC_KEY=your_vapid_public_key
VAPID_PRIVATE_KEY=your_vapid_private_key
```

## Database schema (ringkasan model)

- Order (`src/models/Order.js`)
  - id (UUID PK), userId (UUID|null), refId (UUID), refType (`ticket|destination|banner`)
  - title, location, price, qty, total
  - visitDate (DATEONLY), visitTime
  - status (`PENDING|PAID|USED|CANCELLED`), paymentStatus (`UNPAID|PAID|FAILED|EXPIRED`)
  - inclusions (JSONB), image (JSONB), qrToken (TEXT unique)

- TicketPackage (`src/models/TicketPackage.js`)
  - id, title, location, price, facilities (JSONB), description, image, isActive

- Destination (`src/models/Destination.js`)
  - id, name, category, rating, priceRange, distance, location, tags (JSONB), description, image, isActive

- Banner (`src/models/Banner.js`)
  - id, title, location, description, date, startTime, endTime, duration, price, facilities, image, isActive

- User (`src/models/User.js`)
  - id, name, email (unique), password (hashed), role (`USER|ADMIN`), avatar

- PushSubscription (`src/models/PushSubscription.js`)
  - id, userId, endpoint (unique), keys (JSONB)

> Semua model menggunakan `timestamps: true` sehingga `createdAt`/`updatedAt` tersedia.

## Endpoint (ringkas, metode, auth)

- Auth (`src/routes/authRoutes.js`)
  - POST `/api/auth/register` — register (public)
    - Body: `{ name, email, password }`
    - Response: `{ token, user }`
  - POST `/api/auth/login` — login (public)
    - Body: `{ email, password }`
  - GET `/api/auth/me` — ambil profile (protected)

- Tickets (`src/routes/ticketRoutes.js`)
  - GET `/api/tickets` — list tiket (public)
  - GET `/api/tickets/:id` — detail tiket (public)
  - POST `/api/tickets` — buat tiket (admin)
  - PUT `/api/tickets/:id` — update tiket (admin)
  - DELETE `/api/tickets/:id` — hapus tiket (admin)

- Destinations (`src/routes/destinationRoutes.js`)
  - GET `/api/destinations` — list destinasi (public)
  - GET `/api/destinations/:id` — detail destinasi (public)
  - POST `/api/destinations` — buat destinasi (admin)
  - PUT `/api/destinations/:id` — update destinasi (admin)
  - DELETE `/api/destinations/:id` — hapus destinasi (admin)

- Banners (`src/routes/bannerRoutes.js`)
  - GET `/api/banners` — list banner (public)
  - GET `/api/banners/:id` — detail banner (public)
  - POST `/api/banners` — buat banner (admin)
  - PUT `/api/banners/:id` — update banner (admin)
  - DELETE `/api/banners/:id` — hapus banner (admin)

- Orders (`src/routes/orderRoutes.js`)
  - POST `/api/orders` — buat order (public / optional auth)
    - Body: `{ refType, refId, qty, visitDate, visitTime }`
    - Flow: buat Order (status PENDING), generate `qrToken` setelah pembayaran via Midtrans
  - GET `/api/orders/me` — list orders user (protected)
  - GET `/api/orders/:id` — detail order (owner/admin/guest)
  - PUT `/api/orders/:id/claim` — klaim guest order (optional auth)

- Payment (`src/routes/paymentRoutes.js`)
  - POST `/api/payments/create` — buat transaksi Midtrans (optional auth)
    - Body: `{ orderId }` → mengembalikan `snapToken`, `snapRedirectUrl`
  - POST `/api/payments/notification` — webhook Midtrans (public)

- Admin (`src/routes/adminRoutes.js`)
  - GET `/api/admin/dashboard` — analytics (admin)
  - POST `/api/admin/scan` — scan/validasi QR token (admin)
    - Body: `{ qrToken }` → validasi tanggal/pay/status, set `status=USED` jika valid

- Uploads (`src/routes/uploadRoutes.js`)
  - POST `/api/uploads/:folder` — upload image (admin)

- Notifications (`src/routes/notificationRoutes.js`)
  - POST `/api/notifications/subscribe` — simpan subscription (protected)
  - POST `/api/notifications/test` — kirim test notification (protected)

## Contoh request/response singkat

- Buat order (public):

Request POST `/api/orders`

```json
{
  "refType": "ticket",
  "refId": "<ticket-package-id>",
  "qty": 2,
  "visitDate": "2026-12-20",
  "visitTime": "10:00"
}
```

Response (success 201):

```json
{
  "success": true,
  "message": "Order berhasil dibuat",
  "data": { "order": { "id": "...", "status": "PENDING", "qrToken": null } }
}
```

- Midtrans webhook (POST `/api/payments/notification`) akan memperbarui `paymentStatus` dan `status` order; jika menjadi `PAID` maka sistem akan membuat `qrToken`.

- Scan QR (admin) POST `/api/admin/scan` body `{ "qrToken": "..." }` → respons `IZINKAN MASUK` jika valid.

## Fitur yang sudah diimplementasikan

- Registrasi & login pengguna (JWT) — `src/controllers/authController.js`
- CRUD TicketPackage, Destination, Banner (public + admin)
- Pembuatan Order, klaim guest order, melihat riwayat order
- Integrasi Midtrans untuk pembayaran (pembuatan snap token + webhook handler)
- Generate dan verifikasi QR token (JWT-based) + menghasilkan QR image (data URL)
- Admin scan untuk validasi tiket (cek tanggal, bayar, status, tandai USED)
- Upload gambar via endpoint (multer)
- Push notification subscription dan pengiriman test (web-push)
- Middleware: `protect`, `optionalProtect`, `adminOnly`, upload filter (image types)

## Services penting

- `src/services/qrService.js` — generate/verify QR token (JWT), generate QR image (qrcode)
- `src/services/paymentService.js` — integrasi Midtrans (snap + coreApi notification)
- `src/services/notificationService.js` — send push notifications (web-push)

## Middleware utama

- `src/middleware/authMiddleware.js` — `protect`, `optionalProtect` (menyisipkan `req.user` bila token valid)
- `src/middleware/adminMiddleware.js` — `adminOnly` untuk rute admin
- `src/middleware/uploadMiddleware.js` — multer config (limit 5MB, image types)

## Struktur singkat folder

- `src/config/database.js` — konfigurasi Sequelize
- `src/models/` — definisi model
- `src/controllers/` — logika endpoint
- `src/routes/` — route definitions
- `src/services/` — payment, qr, notification helper
- `src/middleware/` — auth, upload, error handling
- `src/uploads/` — folder penyimpanan sementara (temp)

## Menjalankan & debugging

- Install dependencies dan jalankan:

```bash
npm install
npm start
```

- Untuk development pakai `nodemon` jika tersedia.

## Troubleshooting cepat

- `ECONNREFUSED`: PostgreSQL tidak jalan atau `.env` salah.
- `password authentication failed`: periksa DB_USER/DB_PASSWORD.
- `Token tidak valid`: periksa `JWT_SECRET`.
- Midtrans webhook tidak bekerja: pastikan `MIDTRANS_SERVER_KEY` benar dan endpoint dapat diakses (untuk testing gunakan ngrok).

## Langkah pengembangan lanjutan (rekomendasi)
