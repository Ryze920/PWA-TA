Readme keseluruhan

# 🏖️ WisataKu

Versi dokumentasi ini menyatukan dan memperjelas informasi untuk kedua bagian aplikasi: frontend (React PWA) dan backend (Express + PostgreSQL). README ini memuat struktur proyek, dependensi, spesifikasi teknis, alur bisnis, dan panduan setup agar pengembang atau tim QA dapat langsung menjalankan, mengembangkan, dan menguji aplikasi.

---

## 📌 Ringkasan Singkat

- Frontend: `frontend-wisata` — React + Vite, TailwindCSS, PWA-ready. Menyajikan UI untuk pengguna dan admin.
- Backend: `backend-wisata` — Node.js + Express, Sequelize ORM, PostgreSQL. Menyediakan REST API untuk order, pembayaran, dan validasi QR ticket.

Tujuan: Aplikasi pemesanan tiket wisata berbasis web dengan fitur e-ticket (QR), manajemen konten oleh admin, dan alur pembayaran sederhana untuk prototipe.

---

## 🔎 Ruang Lingkup & Spesifikasi

- Bahasa & runtime: Node.js v18+ (backend), React 19+ (frontend).
- Database: PostgreSQL 12+ (via Sequelize ORM).
- Autentikasi: JWT-based authentication untuk user/admin.
- Format tiket: QR token (JWT) + QR image (Base64) untuk tampilan/print.
- Status tiket: `PENDING`, `PAID`, `USED`, `CANCELLED`.
- Fitur tambahan: Email notification, Push notifications, Offline sales tracking, Report generation (Excel).

Kebutuhan minimal development:

- Node.js v18+
- npm v8+ atau yarn
- PostgreSQL 12+
- Nodemailer (untuk email notifications)
- Web-Push (untuk push notifications)

---

## 🧭 Struktur Proyek (ringkas)

Root menyimpan dua folder utama:

- `backend-wisata/` — API server
  - `src/`
    - `controllers/` — logika endpoint (order, scan, upload, payment)
    - `models/` — Sequelize models (Ticket, User, Order, dll)
    - `routes/` — definisi route API
    - `config/` — koneksi DB, env
  - `package.json` — dependensi backend

- `frontend-wisata/` — React app
  - `src/`
    - `Pages/`, `components/`, `routes/`, `utils/`
  - `package.json` — dependensi frontend, skrip dev/build

Lihat langsung struktur di workspace untuk daftar file lengkap.

---

## 📦 Dependensi Utama

- Backend (lihat `backend-wisata/package.json`):
  - `express` — web framework
  - `sequelize` + `pg` — ORM & driver PostgreSQL
  - `jsonwebtoken` / `bcrypt` (jika ada auth tambahan)
  - `multer` — upload files
  - `qrcode` atau sejenisnya — generate QR image/base64

- Frontend (lihat `frontend-wisata/package.json`):
  - `react`, `react-dom`, `react-router-dom`
  - `vite` — dev server / bundler
  - `tailwindcss` — styling utility
  - `axios` atau `fetch` untuk HTTP client

Catatan: periksa masing-masing `package.json` untuk versi spesifik.

---

## 🧾 Model Data & API (ringkasan penting)

Model Order (intinya):

- `id` (UUID PK)
- `userId` (UUID | null) - referensi User jika login
- `refType` (ENUM: `ticket`, `destination`, `banner`, `jelajahi`)
- `refId` (UUID) - referensi ke TicketPackage, Destination, Banner, atau Jelajahi
- `qty` (INTEGER) - jumlah tiket
- `visitDate` (DATEONLY) - tanggal kunjungan
- `visitTime` (TIME) - jam kunjungan (optional)
- `title`, `location`, `price`, `total` - info produk
- `status` (ENUM: `PENDING`, `PAID`, `USED`, `CANCELLED`)
- `paymentStatus` (ENUM: `UNPAID`, `PAID`, `FAILED`, `EXPIRED`)
- `qrToken` (TEXT unique) - JWT token untuk QR validation
- `image` (JSONB) - struktur gambar (webp, jpeg, sources)
- `inclusions` (JSONB) - fasilitas/inclusion

Model TicketPackage:

- id, title, location, price, facilities (JSONB), description, image (JSONB), isActive

Model Destination:

- id, name, category, rating, priceRange, distance, location, tags (JSONB), description, image (JSONB), isActive

Model Jelajahi (tempat wisata, kuliner, etc):

- id, name, type (jelajahi), lokasi, contact, sosialMedia (JSONB), category, image (JSONB), description, isActive

Model Banner:

- id, title, location, description, date, startTime, endTime, duration, price, facilities, image (JSONB), isActive

Model User:

- id, name, email (unique), password (hashed), role (ENUM: `USER`, `ADMIN`), avatar, phone (optional)

Model OfflineDailySale:

- id, salesDate (DATEONLY unique), cashAmount, qrisAmount, transferAmount, otherAmount, notes

API utama yang sering digunakan:

- `POST /api/orders` — buat order baru
  - Body: `{ refType, refId, qty, visitDate, visitTime }`
  - Response: order data + qrToken (null sampai pembayaran sukses)

- `POST /api/payments/create` — buat transaksi Midtrans
  - Body: `{ orderId }`
  - Response: `snapToken`, `snapRedirectUrl`

- `POST /api/admin/scan` — validasi tiket via qrToken
  - Body: `{ qrToken }`
  - Response: hasil validasi; update status ke `USED` jika valid

Aturan validasi scan:

1. Decode JWT token untuk ambil order data
2. Cari order berdasarkan ID
3. Jika tidak ditemukan → 404
4. Jika visitDate tidak cocok hari ini → error
5. Jika status === 'USED' → error (sudah dipakai)
6. Jika paymentStatus !== 'PAID' → error
7. Jika valid → set `status='USED'` dan return info

---

## 🧾 Alur Bisnis (Business Flow)

1. **User Browse**: User membuka frontend → melihat daftar destinasi, tiket packages, dan jelajahi.
2. **Pilih & Checkout**: User memilih tiket/destinasi → Checkout → mengisi data pemesan & quantity.
3. **Buat Order**: Frontend memanggil `POST /api/orders` untuk membuat order.
4. **Pembayaran**: Backend mengembalikan order dengan status `PENDING`.
   - Jika via Midtrans: user melakukan pembayaran melalui snap modal.
   - Webhook Midtrans akan update `paymentStatus` → `PAID` dan generate `qrToken`.
   - Sistem mengirim email confirmation dengan tiket.
5. **Terima Tiket**: User menerima halaman Success yang menampilkan QR code.
   - QR code dapat disimpan, dicetak, atau dibagikan.
6. **Masuk Lokasi**: Saat masuk lokasi, petugas/admin membuka `AdminScan` → scan QR.
   - Frontend memanggil `POST /api/admin/scan` dengan `qrToken`.
7. **Validasi Tiket**: Backend memvalidasi token (cek tanggal, status bayar, status tiket).
   - Jika valid: tandai ticket sebagai `USED` dan izinkan masuk.
   - Jika tidak: tampilkan error dengan alasan.
8. **Offline Sales Tracking**: Admin dapat mencatat penjualan offline (cash, QRIS, transfer) harian.
9. **Report Generation**: Admin dapat generate laporan penjualan harian/mingguan dalam format Excel.

**Catatan Operasional**:

- Semua aktivitas user tercatat di database (order, payment, scan).
- Email otomatis dikirim untuk: registrasi, forgot password, order confirmation, payment status.
- Push notifications dapat dikirim untuk promosi atau update pesanan.
- Timezone server harus sinkron dengan timezone lokal untuk validasi tanggal.

---

## ✨ Fitur Produk (User & Admin)

- Pengguna
  - 🎫 Jelajah destinasi dan detail tiket/banner
  - 🛒 Checkout tiket dan tampilan QR e-ticket
  - 📱 Riwayat pesanan (dengan login)
  - 👤 Halaman profil dan manage account
  - 💌 Notifikasi email untuk pesanan
  - 📲 Push notifications (PWA-ready)

- Admin
  - 🔐 Login dengan JWT authentication
  - 📊 Dashboard dengan analytics
  - 🎫 Manage tiket packages (CRUD)
  - 🗺️ Manage destinasi (CRUD)
  - 🎨 Manage banner/events (CRUD)
  - 🌍 Manage jelajahi (tempat kuliner, wisata, dll) (CRUD)
  - 👥 Manage pengguna
  - 📷 Scan/validasi QR tiket di gate
  - 📈 Generate laporan penjualan (Excel)
  - 💰 Track penjualan offline (cash, QRIS, transfer)
  - 📧 Verifikasi & test email connection

- Backend
  - Generate & verify QR token (JWT-based)
  - Generate QR image (qrcode library)
  - Integrasi Midtrans untuk pembayaran
  - Simpan & update status tiket
  - Upload image (destinasi, banner, avatars) dengan compression
  - Email service (Nodemailer)
  - Push notification service (web-push)
  - Excel report generation (ExcelJS)

---

## ⚙️ Setup & Jalankan (singkat)

1. Backend

```bash
cd backend-wisata
npm install
# buat .env sesuai template di backend-wisata/.env.example (DB_*, PORT)
npm start
```

2. Frontend

```bash
cd frontend-wisata
npm install
# (opsional) buat .env.local dengan VITE_API_URL=http://localhost:5000/api
npm run dev
```

Default URL dev frontend biasanya `http://localhost:5173`.

---

## 🔍 Testing & Pengembangan

- Tes manual: buat order di frontend → lihat QR → scan lewat `AdminScan`.
- Untuk automated tests: tambahkan unit/integration tests di masing-masing package.
- Gunakan `sequelize-cli` migrations jika proyek berkembang ke produksi.

---

## 🛠️ Catatan Pengembang & Rekomendasi

- Ganti autentikasi berbasis `localStorage` dengan JWT/session-based auth untuk produksi.
- Tambahkan webhooks / integrasi payment gateway untuk status `PAID` nyata.
- Implementasikan rate limiting & sanitasi input pada API.
- Pertimbangkan menyimpan QR image sebagai file pada storage (S3) dan simpan path di DB untuk mengurangi payload.

---

## 📚 Referensi File Penting

- Backend: lihat `backend-wisata/src/controllers/`, `backend-wisata/src/models/`, `backend-wisata/src/routes/`.
- Frontend: lihat `frontend-wisata/src/Pages/`, `frontend-wisata/src/components/`, `frontend-wisata/src/routes/AppRoutes.jsx`.

---

## 🧹 Kandidat File Tidak Digunakan

File-file berikut perlu di-review untuk memastikan masih digunakan atau tidak:

- `frontend-wisata/src/App.css` — kosong, perlu diperiksa apakah masih digunakan atau bisa dihapus.

Catatan: Semua file lain sudah terintegrasi dengan baik dan difungsikan sesuai dengan kebutuhan aplikasi.

---

## 📝 Catatan Terkini (Update v2.0)

Versi 2.0 dari WisataKu sudah menambahkan fitur-fitur berikut:

1. **Autentikasi Proper**: Dari localStorage menuju JWT-based authentication
2. **Email Service**: Integrasi Nodemailer untuk email notifications
3. **Push Notifications**: Web-push untuk notifikasi mobile
4. **Jelajahi Feature**: Manajemen tempat kuliner dan wisata lainnya
5. **Offline Sales**: Tracking penjualan offline dengan berbagai metode pembayaran
6. **Report Generation**: Generate laporan dalam format Excel
7. **Image Optimization**: Compression dan responsive image handling dengan sharp
8. **Admin User Management**: Dashboard untuk manage pengguna

---

Jika Anda ingin:

- Menambahkan fitur baru
- Melakukan deployment ke production
- Setup CI/CD pipeline
- Membuat dokumentasi API endpoint yang lebih detail

Beritahu saya untuk melanjutkan.
