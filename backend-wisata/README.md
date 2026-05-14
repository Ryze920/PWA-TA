# 🔧 Backend WisataKu - API Server

**Backend WisataKu** adalah server REST API yang dibangun dengan Node.js, Express, dan PostgreSQL. Backend ini menyediakan endpoint untuk membuat pemesanan tiket wisata dan memvalidasi tiket melalui QR code.

---

## 📋 Daftar Isi

- [Ringkasan](#-ringkasan)
- [Fitur](#-fitur)
- [Tech Stack](#-tech-stack)
- [Struktur Folder](#-struktur-folder)
- [Instalasi](#-instalasi)
- [Environment Variables](#-environment-variables)
- [Database](#-database)
- [Model Ticket](#-model-ticket)
- [API Endpoint](#-api-endpoint)
- [Menjalankan Server](#-menjalankan-server)
- [Troubleshooting](#-troubleshooting)
- [Pengembangan Lanjutan](#-pengembangan-lanjutan)
- [Referensi Cepat](#-referensi-cepat)

---

## 📌 Ringkasan

Backend ini bertugas sebagai sumber data utama dan logika bisnis untuk aplikasi WisataKu. Backend menerima permintaan order tiket dari frontend, membuat tiket baru ke database, menghasilkan QR code, dan memvalidasi tiket saat admin melakukan scan.

Backend menggunakan:

- **Express** untuk routing dan middleware
- **Sequelize** untuk koneksi database dan model
- **PostgreSQL** sebagai penyimpanan data
- **qrcode** untuk menghasilkan gambar QR yang ditampilkan di frontend
- **uuid** untuk membuat identifier tiket yang unik

---

## ✨ Fitur

- Membuat pemesanan tiket wisata baru
- Generate QR code unik untuk setiap tiket
- Simpan data pesanan ke database PostgreSQL
- Endpoint validasi QR code untuk admin
- Cek status tiket sebelum diizinkan masuk
- Proteksi middleware CORS untuk komunikasi dengan frontend
- Sinkronisasi model dengan database melalui `sequelize.sync()`

---

## 🛠️ Tech Stack

- Node.js 16+
- Express 5
- PostgreSQL
- Sequelize 6
- qrcode
- uuid
- cors
- dotenv
- nodemon
- pg
- pg-hstore

---

## 📁 Struktur Folder

```
backend-wisata/
├── config/
│   └── database.js          # Koneksi PostgreSQL + Sequelize
├── controllers/
│   ├── ticketController.js  # Logika pemesanan tiket
│   └── adminController.js   # Logika validasi tiket admin
├── models/
│   └── Ticket.js            # Model Sequelize Ticket
├── routes/
│   └── apiRoutes.js         # Route API: /order, /scan
├── index.js                 # Entry point server
├── package.json             # Dependencies + scripts
└── .env                     # Konfigurasi environment (tidak di-commit)
```

---

## 🚀 Instalasi

1. Pastikan Node.js dan PostgreSQL sudah terpasang.
2. Buka terminal, lalu jalankan:

```bash
cd backend-wisata
npm install
```

---

## ⚙️ Environment Variables

Buat file `backend-wisata/.env` dengan isi berikut:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=wisata_db
DB_USER=postgres
DB_PASSWORD=your_postgres_password
NODE_ENV=development
PORT=5000
```

Penjelasan:

- `DB_HOST`: host PostgreSQL
- `DB_PORT`: port PostgreSQL (default 5432)
- `DB_NAME`: nama database
- `DB_USER`: username PostgreSQL
- `DB_PASSWORD`: password PostgreSQL
- `NODE_ENV`: environment aplikasi
- `PORT`: port server Express berjalan

---

## 🗄️ Database

### Buat database PostgreSQL

Jalankan di psql atau pgAdmin:

```sql
CREATE DATABASE wisata_db;
```

### Contoh user tambahan (opsional)

```sql
CREATE USER wisata_user WITH PASSWORD 'your_postgres_password';
GRANT ALL PRIVILEGES ON DATABASE wisata_db TO wisata_user;
```

---

## 🧠 Model Ticket

File: `backend-wisata/models/Ticket.js`

Model ticket memiliki field:

- `id`: UUID unik
- `guestName`: nama pemesan
- `email`: email pemesan
- `ticketType`: tipe tiket
- `visitDate`: tanggal kunjungan
- `status`: status tiket (`PENDING`, `PAID`, `USED`)
- `qrCodeString`: string unik untuk QR code

Model ini disimpan di tabel `Tickets` dengan timestamp `createdAt` dan `updatedAt`.

---

## 🌐 API Endpoint

### POST `/api/order`

**Deskripsi**: Membuat pesanan tiket baru dan generate QR code.

**Request body**:

```json
{
  "guestName": "Nama Pengunjung",
  "email": "email@example.com",
  "ticketType": "Tiket Reguler",
  "visitDate": "2026-12-20"
}
```

**Response**:

```json
{
  "message": "Pembelian Berhasil",
  "data": {
    "ticketId": "uuid",
    "guestName": "Nama Pengunjung",
    "qrCodeImage": "data:image/png;base64,...",
    "qrCodeString": "Tiket Reguler-uuid",
    "status": "PAID",
    "visitDate": "2026-12-20"
  }
}
```

### POST `/api/scan`

**Deskripsi**: Validasi QR code tiket admin.

**Request body**:

```json
{
  "qrString": "Tiket Reguler-uuid"
}
```

**Response sukses**:

```json
{
  "message": "IZINKAN MASUK",
  "guest": "Nama Pengunjung"
}
```

**Response error**:

- `404` jika tiket tidak ditemukan
- `400` jika tanggal kunjungan salah atau status sudah `USED`

---

## ▶️ Menjalankan Server

### Development

```bash
cd backend-wisata
npm start
```

Server akan berjalan di `http://localhost:5000`.

### Production

```bash
NODE_ENV=production node index.js
```

---

## 🛠️ Troubleshooting

### Error: `connect ECONNREFUSED`

- Pastikan PostgreSQL berjalan.
- Periksa `DB_HOST` dan `DB_PORT` di `.env`.

### Error: `password authentication failed`

- Verifikasi `DB_USER` dan `DB_PASSWORD`.
- Pastikan user PostgreSQL benar.

### Error: `database does not exist`

- Buat database sesuai nama di `.env`.
- Jalankan `CREATE DATABASE wisata_db;`.

---

## 🚧 Pengembangan Lanjutan

Beberapa perbaikan yang dapat dilakukan:

- Tambahkan autentikasi JWT untuk admin dan user.
- Implementasikan migration Sequelize untuk struktur database.
- Tambahkan logging yang lebih baik.
- Tambahkan validasi input lebih kuat di backend.
- Tambahkan endpoint untuk list tiket/history order.

---

## 📚 Referensi Cepat

- `backend-wisata/index.js`
- `backend-wisata/config/database.js`
- `backend-wisata/models/Ticket.js`
- `backend-wisata/controllers/ticketController.js`
- `backend-wisata/controllers/adminController.js`
- `backend-wisata/routes/apiRoutes.js`
