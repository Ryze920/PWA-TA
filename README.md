# 🏖️ WisataKu - Aplikasi Pemesanan & Manajemen Tiket Wisata

**WisataKu** adalah aplikasi web modern untuk pemesanan tiket wisata dan manajemen destinasi pariwisata. Aplikasi ini dirancang sebagai Progressive Web App (PWA) yang responsif dan offline-ready untuk pengalaman pengguna yang optimal.

---

## 📋 Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Tech Stack](#-tech-stack)
- [Struktur Project](#-struktur-project)
- [Setup & Instalasi](#-setup--instalasi)
- [Cara Menggunakan](#-cara-menggunakan)
- [API Endpoints](#-api-endpoints)
- [Panduan Pengembangan](#-panduan-pengembangan)

---

## ✨ Fitur Utama

### 👥 Untuk Pengguna (Wisatawan)

- **🎫 Pemesanan Tiket** - Pesan tiket wisata dengan mudah
- **🏷️ Generate QR Code** - QR code otomatis untuk setiap pemesanan
- **📱 Offline Ready** - Aplikasi berfungsi offline sebagai PWA
- **🗺️ Jelajahi Destinasi** - Lihat daftar destinasi wisata dan kuliner lokal
- **📝 Riwayat Pesanan** - Kelola dan lihat semua pesanan Anda
- **📱 Mobile First** - Desain responsif untuk semua ukuran perangkat
- **🎯 Search & Filter** - Cari destinasi berdasarkan kategori

### 🔐 Untuk Admin

- **📊 Dashboard Admin** - Monitor semua pemesanan dan tiket
- **🔍 Scan QR Code** - Validasi tiket wisatawan dengan scan QR
- **🎟️ Kelola Tiket** - Tambah, edit, hapus jenis tiket
- **📰 Kelola Iklan & Banner** - Atur konten promosi
- **✅ Validasi Tiket** - Ubah status tiket saat wisatawan check-in

---

## 🛠️ Tech Stack

### Frontend

```
React 19              → UI Framework modern
Vite 7               → Build tool cepat
TailwindCSS 3        → Styling & responsive design
React Router 7       → Routing & navigation
Axios 1.13           → HTTP client untuk API
React Icons 5.6      → Icon library
React QR Scanner 2.5 → Scanner QR code
Vite PWA Plugin      → Progressive Web App support
```

### Backend

```
Node.js + Express 5      → Server & API framework
PostgreSQL + Sequelize   → Database & ORM
QRCode 1.5              → Generate QR code
UUID 13                 → Generate unique ID
CORS                    → Enable cross-origin requests
Dotenv 17               → Environment variables
Nodemon 3               → Development auto-restart
```

---

## 📁 Struktur Project

```
PROJEK INTI/
├── frontend-wisata/          # 🎨 React App (PWA)
│   ├── src/
│   │   ├── Pages/            # Halaman utama aplikasi
│   │   │   ├── HomePage.jsx        → Halaman home dengan banner & tiket
│   │   │   ├── JelajahiPage.jsx    → Jelajahi destinasi wisata
│   │   │   └── PesananPage.jsx     → Lihat riwayat pesanan
│   │   ├── components/       # Komponen UI
│   │   │   ├── User/               → Komponen user interface
│   │   │   │   ├── Banner.jsx      → Slider banner promosi
│   │   │   │   ├── TicketCard.jsx  → Kartu tiket paket
│   │   │   │   ├── DestinationCard.jsx → Kartu destinasi
│   │   │   │   ├── BottomNav.jsx   → Navigation mobile & desktop
│   │   │   │   └── Banner.jsx      → Banner hero
│   │   │   ├── Admin/              → Admin dashboard components
│   │   │   │   ├── AdminDashboard.jsx   → Layout admin
│   │   │   │   ├── DashboardHome.jsx    → Home admin
│   │   │   │   ├── KelolaTiket.jsx      → Manage tiket
│   │   │   │   ├── LapakIklan.jsx       → Manage lapak iklan
│   │   │   │   ├── Iklan.jsx            → Manage iklan
│   │   │   │   └── Banner.jsx           → Manage banner
│   │   │   ├── AdminScan.jsx       → QR code scanner admin
│   │   │   ├── OrderForm.jsx       → Form pemesanan tiket
│   │   │   └── services/
│   │   │       └── ResponsiveImage.jsx → Optimasi gambar responsive
│   │   ├── routes/
│   │   │   └── AppRoutes.jsx       → Routing utama aplikasi
│   │   ├── data/                   # Data mock/static
│   │   │   ├── datahome.js         → Data tiket & banner
│   │   │   ├── jelajahidata.js     → Data destinasi & kuliner
│   │   │   └── dataNav.js          → Data navigation
│   │   ├── App.jsx                 # Root komponen
│   │   ├── main.jsx                # Entry point
│   │   ├── App.css & index.css      # Styling global
│   │   └── assets/                 # Static assets
│   ├── public/                     # Static files
│   ├── package.json                # Dependencies npm
│   ├── vite.config.js              # Konfigurasi Vite
│   ├── tailwind.config.js          # Konfigurasi TailwindCSS
│   ├── postcss.config.js           # Konfigurasi PostCSS
│   └── README.md                   # Dokumentasi frontend
│
└── backend-wisata/          # 🔧 Node.js API Server
    ├── config/
    │   └── database.js              → Koneksi PostgreSQL + Sequelize
    ├── controllers/
    │   ├── ticketController.js      → Logika pemesanan tiket
    │   └── adminController.js       → Logika validasi tiket admin
    ├── models/
    │   └── Ticket.js                → Schema tabel Ticket di DB
    ├── routes/
    │   └── apiRoutes.js             → Definisi endpoint API
    ├── index.js                     # Entry point server
    ├── package.json                 # Dependencies npm
    └── .env                         # Environment variables (tidak di-commit)
```

---

## 🚀 Setup & Instalasi

### Prerequisites (Requirement)

- **Node.js** v16 atau lebih tinggi
- **PostgreSQL** v12 atau lebih tinggi
- **npm** atau **yarn** (package manager)
- **Git** (untuk version control)

### Langkah-langkah Setup

#### 1️⃣ Clone Repository

```bash
git clone <repository-url>
cd "PROJEK INTI"
```

#### 2️⃣ Setup Database PostgreSQL

```bash
# 1. Buka PostgreSQL terminal/pgAdmin
# 2. Buat database baru
CREATE DATABASE wisata_db;

# 3. (Opsional) Buat user khusus
CREATE USER wisata_user WITH PASSWORD 'password_anda';
ALTER ROLE wisata_user WITH CREATEDB;
```

#### 3️⃣ Setup Backend

```bash
cd backend-wisata

# Install dependencies
npm install

# Buat file .env
# Isi dengan konfigurasi database Anda:
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=wisata_db
# DB_USER=postgres (atau wisata_user)
# DB_PASSWORD=password_anda
# NODE_ENV=development
# PORT=5000

# Jalankan server (dengan auto-restart)
npm start
# Server akan berjalan di http://localhost:5000
```

#### 4️⃣ Setup Frontend

```bash
cd frontend-wisata

# Install dependencies
npm install

# Jalankan dev server
npm run dev
# Aplikasi akan berjalan di http://localhost:5173

# Build untuk production
npm run build
# Hasil build ada di folder 'dist/'

# Preview build
npm run preview

# Lint code
npm run lint
```

---

## 💻 Cara Menggunakan

### Untuk Pengguna Wisatawan

#### 🏠 Halaman Home

1. Buka aplikasi di browser atau install sebagai PWA
2. Lihat **Banner promosi** yang berisi event terbaru
3. Scroll untuk melihat **Tiket Paket** tersedia
4. Lihat **Destinasi Lain** dengan rating dan harga

#### 🎫 Pesan Tiket

1. Klik tombol "Detail" pada kartu tiket
2. Isi form pesanan (nama, email, jenis tiket, tanggal kunjung)
3. Sistem akan generate **QR Code** unik untuk Anda
4. Simpan/screenshot QR code untuk keperluan validasi

#### 🗺️ Jelajahi Destinasi

1. Navigasi ke halaman "Jelajah"
2. Lihat daftar destinasi wisata & kuliner
3. Filter berdasarkan kategori (Cafe, Kuliner Lokal, Dessert, dll)
4. Klik "Detail" untuk informasi lebih lengkap

#### 📝 Lihat Pesanan

1. Navigasi ke halaman "Pesanan"
2. Lihat semua tiket yang sudah Anda pesan
3. Lihat status tiket (PAID, USED, EXPIRED, dll)
4. Download atau share QR code Anda

### Untuk Admin

#### 📊 Akses Dashboard Admin

1. Login ke `/admin` (akses default terbuka, perlu implementasi auth)
2. Lihat ringkasan data pemesanan

#### 🔍 Validasi Tiket dengan QR Scanner

1. Navigasi ke `/admin/scan`
2. Berikan akses kamera ke browser
3. Arahkan kamera ke QR code wisatawan
4. Sistem otomatis validasi dan ubah status tiket menjadi USED

#### 🎟️ Kelola Tiket

1. Navigasi ke `/admin/tiket`
2. Lihat daftar semua tiket yang terjual
3. Tambah jenis tiket baru
4. Edit atau hapus tiket sesuai kebutuhan

#### 📰 Kelola Konten

- **Banner**: `/admin/banner` → Edit banner promosi
- **Iklan**: `/admin/iklan` → Kelola iklan di aplikasi
- **Lapak Iklan**: `/admin/lapak` → Manage vendor/merchant

---

## 🔌 API Endpoints

### Base URL

```
http://localhost:5000/api
```

### 📮 Endpoints

#### 1. POST `/order` - Pesan Tiket

Untuk wisatawan membuat pemesanan tiket baru.

**Request:**

```json
{
  "guestName": "John Doe",
  "email": "john@example.com",
  "ticketType": "Tiket Reguler",
  "visitDate": "2026-12-20"
}
```

**Response (201 Created):**

```json
{
  "message": "Pembelian Berhasil",
  "data": {
    "ticketId": "550e8400-e29b-41d4-a716-446655440000",
    "guestName": "John Doe",
    "qrCodeImage": "data:image/png;base64,...",
    "qrCodeString": "Tiket Reguler-550e8400-e29b-41d4-a716-446655440000",
    "status": "PAID",
    "visitDate": "2026-12-20"
  }
}
```

#### 2. POST `/scan` - Validasi Tiket Admin

Untuk admin memvalidasi tiket dengan QR code.

**Request:**

```json
{
  "qrCodeString": "Tiket Reguler-550e8400-e29b-41d4-a716-446655440000"
}
```

**Response (200 OK):**

```json
{
  "message": "Tiket Sah",
  "data": {
    "ticketId": "550e8400-e29b-41d4-a716-446655440000",
    "guestName": "John Doe",
    "ticketType": "Tiket Reguler",
    "visitDate": "2026-12-20",
    "status": "USED"
  }
}
```

---

## 🔧 Panduan Pengembangan

### Menambah Halaman Baru

1. **Buat komponen di `src/Pages/`:**

   ```jsx
   // src/Pages/NewPage.jsx
   const NewPage = () => {
     return (
       <div className="min-h-screen bg-[#f6f7f9]">
         <h1>Halaman Baru</h1>
       </div>
     );
   };
   export default NewPage;
   ```

2. **Daftarkan route di `src/routes/AppRoutes.jsx`:**

   ```jsx
   <Route path="/newpage" element={<NewPage />} />
   ```

3. **Tambah navigasi di `src/data/dataNav.js`:**
   ```js
   {
     name: "New Page",
     icon: FiNewIcon,
     path: "/newpage",
   }
   ```

### Menambah Komponen UI

1. Buat file di `src/components/User/` atau `src/components/Admin/`
2. Gunakan **TailwindCSS** untuk styling
3. Gunakan **ResponsiveImage** untuk optimasi gambar
4. Impor di komponen induk yang membutuhkan

### Styling dengan TailwindCSS

Aplikasi menggunakan **custom colors** yang sudah dikonfigurasi:

```js
// tailwind.config.js
colors: {
  brand: {
    dark: "#1a1a2e",      // Navy gelap
    purple: "#6c63ff",     // Purple
    gold: "#ffb654",       // Gold/Kuning
    pink: "#ff6b9d",       // Pink
    bg: "#f0ebe3",         // Cream background
  },
}
```

**Contoh penggunaan:**

```jsx
<button className="bg-[#008080] text-white px-4 py-2 rounded-lg hover:bg-[#005f5f] transition-colors">
  Pesan Sekarang
</button>
```

### Responsive Image Optimization

Gunakan komponen **ResponsiveImage** untuk loading gambar yang optimal:

```jsx
<ResponsiveImage
  imageSet={data.image}
  alt="Deskripsi gambar"
  className="w-full h-auto rounded-lg"
/>
```

Komponen ini otomatis:

- ✅ Menyajikan format WebP untuk browser modern
- ✅ Fallback ke JPEG untuk browser lama
- ✅ Lazy loading gambar
- ✅ Responsive sizes

### Koneksi dengan API Backend

Gunakan **Axios** untuk fetch data:

```jsx
import axios from "axios";

const API_URL = "http://localhost:5000/api";

// POST order tiket
const orderTicket = async (ticketData) => {
  const response = await axios.post(`${API_URL}/order`, ticketData);
  return response.data;
};

// POST scan QR code
const scanTicket = async (qrCodeString) => {
  const response = await axios.post(`${API_URL}/scan`, {
    qrCodeString: qrCodeString,
  });
  return response.data;
};
```

### Environment Variables

**Backend (.env):**

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=wisata_db
DB_USER=postgres
DB_PASSWORD=your_password
NODE_ENV=development
PORT=5000
```

**Frontend (.env.local atau hardcode di code):**

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🎨 Design System

### Warna Brand

- **Teal (Primary)**: `#008080` - CTA buttons, active states
- **Cream (Background)**: `#f0ebe3` - Page background
- **Navy (Dark)**: `#1a1a2e` - Text utama
- **Gold**: `#ffb654` - Highlights, special badges
- **Pink**: `#ff6b9d` - Accent colors

### Typography

- **Display Font**: Syne (bold, headings)
- **Body Font**: DM Sans (regular, body text)
- **Fallback**: System sans-serif

### Spacing & Border Radius

- **Button Border Radius**: `rounded-xl` hingga `rounded-3xl`
- **Card Border Radius**: `rounded-[20px]`
- **General**: Tailwind spacing scale (px-4, py-2, gap-3, dll)

---

## 📱 Progressive Web App (PWA)

Aplikasi sudah dikonfigurasi sebagai PWA dengan **vite-plugin-pwa**:

### Fitur PWA

✅ **Installable** - Dapat diinstall di home screen  
✅ **Offline Ready** - Berfungsi tanpa koneksi internet  
✅ **Fast Loading** - Service worker untuk caching  
✅ **App Shell** - Seperti aplikasi native

### Install PWA

1. Buka aplikasi di browser
2. Klik icon "Install" (biasanya di address bar)
3. Pilih "Install App" dan follow instruksi
4. Aplikasi akan tersedia di home screen seperti aplikasi native

---

## 🐛 Troubleshooting

### Frontend tidak bisa akses Backend API

**Solusi:**

- ✅ Pastikan backend server sudah berjalan (`npm start` di backend-wisata)
- ✅ Cek PORT backend (default: 5000)
- ✅ Pastikan CORS sudah dikonfigurasi di backend

### Database Connection Error

**Solusi:**

- ✅ Cek PostgreSQL service sudah running
- ✅ Verifikasi credentials di file `.env`
- ✅ Pastikan database `wisata_db` sudah dibuat
- ✅ Restart server backend

### Gambar tidak load

**Solusi:**

- ✅ Cek URL gambar di data files
- ✅ Verifikasi koneksi internet
- ✅ Browser mungkin memblok CORS (check console)

### QR Code Scanner tidak bekerja

**Solusi:**

- ✅ Berikan permission akses kamera ke browser
- ✅ Gunakan HTTPS atau localhost (requirement browser)
- ✅ Clear cache browser dan refresh

---

## 📖 Dokumentasi Tambahan

- **Frontend**: Lihat [frontend-wisata/README.md](./frontend-wisata/README.md)
- **Backend**: Lihat [backend-wisata/README.md](./backend-wisata/README.md) (jika ada)
- **TailwindCSS**: https://tailwindcss.com/docs
- **React Router**: https://reactrouter.com/
- **Sequelize ORM**: https://sequelize.org/docs/

---

## 🤝 Kontribusi

Untuk berkontribusi pada project:

1. Fork repository
2. Buat branch feature (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Coding Standards

- Gunakan **ESLint** untuk consistency (`npm run lint`)
- Follow **Airbnb JavaScript Style Guide**
- Comments dalam Bahasa Indonesia jika perlu
- Commit message yang jelas dan deskriptif

---

## 📄 Lisensi

Project ini menggunakan lisensi **ISC**. Lihat file LICENSE untuk detail.

---

## 👤 Author

Project ini merupakan Tugas Akhir (TA) untuk sistem pemesanan dan manajemen tiket wisata.

**Dibuat dengan ❤️ oleh Tim Pengembang**

---

## 📞 Support

Jika ada pertanyaan atau issue:

- 💬 Buat issue di GitHub
- 📧 Hubungi via email
- 💡 Diskusi di GitHub Discussions

---

## 🗓️ Changelog

### v1.0.0 (Current)

- ✅ Fitur pemesanan tiket dengan QR code generation
- ✅ Dashboard admin dengan QR code scanner
- ✅ Halaman jelajahi destinasi dan kuliner
- ✅ Responsive design mobile-first
- ✅ PWA support (offline ready)
- ✅ Optimasi gambar responsive

### Planned Features 🔜

- 🔐 Implementasi authentication (Login/Register)
- 💳 Integrasi payment gateway (Midtrans/Xendit)
- 📧 Email notification untuk pesanan
- 🗺️ Maps integration untuk lokasi destinasi
- ⭐ Review & rating sistem
- 🔔 Push notifications (PWA)

---

**Last Updated**: April 2026  
**Version**: 1.0.0  
**Status**: 🟢 Stable
