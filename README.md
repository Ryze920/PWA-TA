# 🏖️ WisataKu - Aplikasi Pemesanan & Manajemen Tiket Wisata

**WisataKu** adalah aplikasi web pariwisata yang terdiri dari frontend React PWA dan backend API Express + PostgreSQL. Aplikasi ini mendukung pemesanan tiket, QR code e-ticket, validasi tiket admin, serta halaman administrasi untuk mengelola konten aplikasi.

---

## 📋 Daftar Isi

- [Ringkasan](#-ringkasan)
- [Fitur Utama](#-fitur-utama)
- [Arsitektur & Alur](#-arsitektur--alur)
- [Struktur Folder](#-struktur-folder)
- [Skema Data & Database](#-skema-data--database)
- [API Endpoint](#-api-endpoint)
- [Setup & Instalasi](#-setup--instalasi)
- [Cara Menjalankan](#-cara-menjalankan)
- [Catatan Pengembangan](#-catatan-pengembangan)
- [Referensi Utama](#-referensi-utama)

---

## 📌 Ringkasan

Proyek ini dibagi menjadi dua bagian utama:

1. `frontend-wisata` : Aplikasi React + Vite yang menampilkan UI pengguna dan admin.
2. `backend-wisata` : Server Express dengan database PostgreSQL untuk menyimpan tiket dan memvalidasi scan QR.

Frontend menggunakan React Router untuk navigation, TailwindCSS untuk styling, dan dukungan PWA untuk pengalaman mobile yang lebih baik. Backend menggunakan Sequelize sebagai ORM untuk berinteraksi dengan PostgreSQL.

---

## ✨ Fitur Utama

### Untuk Pengguna (Wisatawan)

- Pemesanan tiket wisata
- Halaman detail tiket dan destinasi
- Checkout dengan jumlah tiket dan total otomatis
- Halaman sukses pembayaran dengan pilihan simpan riwayat
- Riwayat pesanan disimpan di `localStorage`
- Generate QR ticket untuk setiap pesanan
- Halaman profil dan login/user flow sederhana
- Navigasi mobile-friendly dengan bottom navigation

### Untuk Admin

- Login admin sederhana menggunakan `localStorage`
- Dashboard admin untuk mengelola halaman
- Scan QR code untuk validasi tiket
- Halaman kelola tiket, destinasi, banner, dan jelajah
- Proteksi route admin dengan `ProtectedRoute`

### Backend

- Endpoint REST API untuk membuat order tiket
- Endpoint REST API untuk validasi scan QR ticket
- Generate string QR unik dan gambar QR Base64
- Simpan data tiket ke PostgreSQL
- Validasi status tiket dan tanggal kunjungan

---

## 🏗️ Arsitektur & Alur

### Bagian-bagian utama

- Frontend React: `frontend-wisata`
- Backend Express: `backend-wisata`
- Database PostgreSQL: `backend-wisata/config/database.js`
- Model Ticket: `backend-wisata/models/Ticket.js`

### Alur Umum

```
[User] --(akses UI)--> Frontend React
    |                        |
    |--(POST /api/order)--> Backend Express
    |                        |
    |<-(QR + order data)--- Backend
    |                        |
    |--(simpan localStorage)--> Browser
    |
    +--(scan QR oleh Admin)--> Frontend Admin
                             |
    |--(POST /api/scan)-----> Backend Express
                             |
                             +-> Database validate ticket
```

### Alur Pesanan Pengguna

1. User pilih tiket di halaman `Home` atau `Detail`.
2. Arahkan ke `CheckoutPage`.
3. Simpan order sementara ke `localStorage`.
4. Tampilkan halaman `SuccessPage`.
5. Jika user login, simpan order ke riwayat lokal.

### Alur Validasi Admin

1. Admin login ke `/admin/login`.
2. Buka halaman `/admin/scan`.
3. Scan QR code tiket.
4. Kirim `qrString` ke backend.
5. Backend validasi ticket dan update status menjadi `USED`.

---

## 📁 Struktur Folder

```
PROJEK INTI/
├── backend-wisata/          # Backend server Express + PostgreSQL
│   ├── config/
│   │   └── database.js          # Setup koneksi database Sequelize
│   ├── controllers/
│   │   ├── ticketController.js  # Logika order tiket
│   │   └── adminController.js   # Logika validasi QR scan
│   ├── models/
│   │   └── Ticket.js            # Model Sequelize Ticket
│   ├── routes/
│   │   └── apiRoutes.js         # Route API /api/order & /api/scan
│   ├── index.js                 # Entry point server
│   ├── package.json             # Dependency backend
│   └── .env                     # Environment variable backend
│
└── frontend-wisata/         # Frontend React App
    ├── src/
    │   ├── Pages/               # Halaman aplikasi
    │   │   ├── HomePage.jsx
    │   │   ├── JelajahiPage.jsx
    │   │   ├── PesananPage.jsx
    │   │   ├── DetailPage.jsx
    │   │   ├── CheckoutPage.jsx
    │   │   ├── SuccessPage.jsx
    │   │   ├── OrderDetailPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── Admin/AdminLoginPage.jsx
    │   ├── components/           # Komponen UI reusable
    │   │   ├── User/
    │   │   ├── Admin/
    │   │   ├── AdminScan.jsx
    │   │   ├── OrderForm.jsx
    │   │   └── services/
    │   ├── data/                 # Data mock & konten statis
    │   ├── routes/AppRoutes.jsx  # Routing aplikasi
    │   ├── utils/auth.js         # Simulasi auth dan localStorage
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── App.css
    │   └── index.css
    ├── public/                  # Static assets & manifest
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── eslint.config.js
    └── README.md
```

---

## 🧠 Skema Data & Database

### Model Ticket (`backend-wisata/models/Ticket.js`)

- `id`: UUID, primary key
- `guestName`: string, nama pemesan
- `email`: string, email pemesan
- `ticketType`: string, tipe tiket
- `visitDate`: DATEONLY, tanggal kunjungan
- `status`: ENUM(`PENDING`, `PAID`, `USED`)
- `qrCodeString`: text, string unik QR

### Penjelasan Status Ticket

- `PENDING` : tiket belum dibayar atau proses belum selesai
- `PAID`    : tiket sudah dibayar
- `USED`    : tiket sudah dipakai di gate masuk

### Skema Validasi QR

1. Admin scan QR dan kirim `qrString` ke backend.
2. Backend cari tiket dengan `qrCodeString`.
3. Jika tiket tidak ditemukan, return 404.
4. Jika tanggal kunjungan salah, return 400.
5. Jika status `USED`, return 400.
6. Jika valid, update status ke `USED`.

---

## 🌐 API Endpoint

### `POST /api/order`

- Fungsi: Buat pesanan baru dan generate data QR.
- Request body:
  - `guestName`
  - `email`
  - `ticketType`
  - `visitDate`
- Response:
  - `ticketId`
  - `guestName`
  - `qrCodeImage`
  - `qrCodeString`
  - `status`
  - `visitDate`

### `POST /api/scan`

- Fungsi: Validasi tiket dari QR scan.
- Request body:
  - `qrString`
- Response:
  - `message`
  - `guest` (jika sukses)

---

## ⚙️ Setup & Instalasi

### A. Setup Backend

1. Buka terminal:

```bash
cd backend-wisata
npm install
```

2. Buat file `.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=wisata_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password
NODE_ENV=development
PORT=5000
```

3. Jalankan backend:

```bash
npm start
```

Backend akan berjalan di `http://localhost:5000`.

### B. Setup Frontend

1. Buka terminal baru:

```bash
cd frontend-wisata
npm install
```

2. (Opsional) Buat file `.env.local` untuk URL API:

```env
VITE_API_URL=http://localhost:5000/api
```

3. Jalankan frontend:

```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`.

---

## ▶️ Cara Menjalankan

### Backend

```bash
cd backend-wisata
npm start
```

### Frontend

```bash
cd frontend-wisata
npm run dev
```

### Build Frontend

```bash
cd frontend-wisata
npm run build
```

### Lint Frontend

```bash
cd frontend-wisata
npm run lint
```

---

## 🧩 Catatan Pengembangan

- Frontend saat ini menggunakan `localStorage` untuk menyimpan sesi user, order, dan data riwayat.
- Backend sudah menyediakan API `POST /api/order` dan `POST /api/scan`, namun integrasi penuh antar frontend-backend dapat ditingkatkan di masa depan.
- Admin auth bersifat sederhana dan cocok untuk prototype; sebaiknya diganti dengan autentikasi nyata di produksi.
- Tambahkan validasi form yang lebih ketat di frontend untuk input checkout dan pendaftaran.
- Pertimbangkan menambahkan migrasi Sequelize untuk manajemen schema database.

---

## 📚 Referensi Utama

- `frontend-wisata/src/routes/AppRoutes.jsx` — Daftar routing user dan admin
- `frontend-wisata/src/utils/auth.js` — Simulasi login, register, dan session
- `backend-wisata/models/Ticket.js` — Schema model tiket
- `backend-wisata/controllers/ticketController.js` — Logika pembuatan order tiket
- `backend-wisata/controllers/adminController.js` — Logika validasi QR scan
- `backend-wisata/routes/apiRoutes.js` — Route API endpoint

---

## ✅ Kesimpulan

README ini kini menjelaskan secara jelas:

- fitur utama aplikasi
- struktur folder frontend dan backend
- alur pengguna dan admin
- skema database tiket
- API endpoint yang tersedia
- cara setup dan menjalankan project

Dokumentasi ini dibuat agar developer baru atau pengguna dapat memahami arsitektur dan komponen WisataKu dengan cepat.
