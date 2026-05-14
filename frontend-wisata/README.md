# 🎨 Frontend WisataKu - Progressive Web App

**Frontend WisataKu** adalah aplikasi React yang responsif dan modern untuk pemesanan tiket wisata. Dibangun dengan teknologi terkini untuk memberikan pengalaman pengguna terbaik di semua perangkat.

---

## 📋 Daftar Isi

- [Fitur](#-fitur)
- [Tech Stack](#-tech-stack)
- [Struktur Folder](#-struktur-folder)
- [Instalasi Cepat](#-instalasi-cepat)
- [Menjalankan Aplikasi](#-menjalankan-aplikasi)
- [Komponen Utama](#-komponen-utama)
- [Routing](#-routing)
- [Styling](#-styling)
- [Data Management](#-data-management)

---

## ✨ Fitur

### 🎯 User Interface

- **Responsive Design** - Mobile-first design yang sempurna di semua ukuran
- **Modern UI/UX** - TailwindCSS untuk styling yang konsisten
- **Dark Mode Ready** - Siap untuk implementasi dark mode
- **Loading Optimization** - Lazy loading untuk gambar dan komponen

### 🎫 Fitur Pemesanan

- **Browse Tiket & Destinasi** - Lihat paket tiket dan destinasi wisata yang tersedia
- **Detail Page** - Informasi lengkap tiket/destinasi sebelum pesan
- **Checkout** - Proses pemesanan dengan input quantity dan total harga
- **Generate QR Code** - QR code unik untuk setiap pemesanan sukses
- **Riwayat Pesanan** - Lihat semua pesanan Anda (user login)
- **Order Tracking** - Email & simpan order otomatis

### 🗺️ Jelajahi Destinasi

- **Lihat Destinasi** - Daftar wisata dan kuliner lokal
- **Filter Kategori** - Cari berdasarkan tipe destinasi
- **Rating & Reviews** - Lihat rating dari destinasi
- **Detail Lengkap** - Informasi detail setiap lokasi

### 📱 Progressive Web App

- **Installable** - Install di home screen seperti native app
- **Offline Support** - Tetap berfungsi tanpa internet
- **Fast Loading** - Service worker untuk performa maksimal
- **Push Notifications** - Notifikasi untuk update (planned)

---

## 🛠️ Tech Stack

```
React 19.2.0            → UI Framework terbaru
Vite 7.2.4              → Build tool super cepat (ESM native)
TailwindCSS 3.4.17      → Utility-first CSS framework
React Router 7.12.0     → Client-side routing
Axios 1.13.2            → HTTP client untuk API calls
React Icons 5.6.0       → SVG icon library (6000+ icons)
qrcode.react 3.1.4      → QR code generation untuk tiket
React QR Scanner 2.5.1  → QR code scanner dari kamera
Vite PWA Plugin 1.2.0   → Progressive Web App support
PostCSS 8.5.6           → CSS processing
ESLint 9.39.1           → Code linting
Autoprefixer 10.4.23    → CSS vendor prefixing
```

---

## 📁 Struktur Folder

```
frontend-wisata/
├── src/
│   ├── Pages/                    # 📄 Halaman Utama
│   │   ├── HomePage.jsx          → Home dengan banner & tiket
│   │   ├── JelajahiPage.jsx      → Jelajahi destinasi
│   │   └── PesananPage.jsx       → Riwayat pesanan
│   │
│   ├── components/               # 🧩 Komponen Reusable
│   │   ├── User/                 → User interface components
│   │   │   ├── Banner.jsx        → Slider/carousel banner
│   │   │   ├── TicketCard.jsx    → Kartu tiket paket
│   │   │   ├── DestinationCard.jsx → Kartu destinasi
│   │   │   ├── BottomNav.jsx     → Bottom nav (mobile) & sidebar (desktop)
│   │   │   └── Banner.jsx        → Banner hero dengan gradient
│   │   ├── Admin/                → Admin panel components
│   │   │   ├── AdminDashboard.jsx   → Layout admin
│   │   │   ├── DashboardHome.jsx    → Home dashboard
│   │   │   ├── KelolaTiket.jsx      → CRUD tiket
│   │   │   ├── LapakIklan.jsx       → Manage lapak
│   │   │   ├── Iklan.jsx            → Manage iklan
│   │   │   └── Banner.jsx           → Manage banner
│   │   ├── AdminScan.jsx         → QR code scanner
│   │   ├── OrderForm.jsx         → Form pemesanan
│   │   └── services/
│   │       └── ResponsiveImage.jsx → Optimasi gambar responsive
│   │
│   ├── routes/                   # 🛣️ Routing
│   │   └── AppRoutes.jsx         → Definisi semua routes
│   │
│   ├── data/                     # 📊 Static Data
│   │   ├── datahome.js           → Data tiket, banner, user
│   │   ├── jelajahidata.js       → Data destinasi & kuliner
│   │   └── dataNav.js            → Data navigation items
│   │
│   ├── assets/                   # 🖼️ Static Assets
│   │   └── (gambar, icons, fonts)
│   │
│   ├── App.jsx                   # 🎯 Root Component
│   ├── App.css                   # 🎨 Global App Styles
│   ├── index.css                 # 🎨 Global Styles
│   └── main.jsx                  # ⚙️ Entry Point
│
├── public/                       # 📦 Public Assets
│   ├── manifest.json             → PWA manifest
│   └── (static files)
│
├── vite.config.js               # ⚙️ Vite Configuration
├── tailwind.config.js           # 🎨 TailwindCSS Theme
├── postcss.config.js            # 🔧 PostCSS Config
├── eslint.config.js             # ✅ Linting Rules
├── package.json                 # 📦 Dependencies
└── README.md                     # 📖 Dokumentasi (file ini)
```

---

## 🚀 Instalasi Cepat

### Prerequisites

- Node.js v16+ ([Download](https://nodejs.org/))
- npm atau yarn

### Step 1: Install Dependencies

```bash
cd frontend-wisata
npm install
```

### Step 2: Setup Environment (Optional)

```bash
# Buat file .env.local
echo "VITE_API_URL=http://localhost:5000/api" > .env.local
```

### Step 3: Jalankan Dev Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173` 🎉

---

## 💻 Menjalankan Aplikasi

### Development Mode

```bash
npm run dev
```

- Hot reload aktif
- Source maps untuk debugging
- Slower initial build tapi dev experience lebih baik

### Production Build

```bash
npm run build
```

- Optimasi code (minify, tree-shake)
- Output di folder `dist/`
- Ready untuk deploy

### Preview Build

```bash
npm run preview
```

- Preview hasil build secara lokal
- Berguna untuk testing sebelum deploy

### Linting

```bash
npm run lint
```

- Check code quality dengan ESLint
- Detect bugs dan style issues

---

## 🧩 Komponen Utama

### 📄 Pages (Halaman)

#### HomePage.jsx

**Fungsi**: Halaman utama aplikasi

- Greeting pesan sambutan ke user
- Banner slider promosi event
- Tiket paket yang sedang populer
- Destinasi lain dengan rating

**Props**: Tidak ada (data dari datahome.js)

```jsx
import HomePage from "./Pages/HomePage";

<HomePage />; // Langsung render, no props needed
```

---

#### JelajahiPage.jsx

**Fungsi**: Jelajahi destinasi wisata dan kuliner lokal

- Daftar destinasi dengan kategori
- Filter berdasarkan kategori
- Search functionality
- Responsive grid desktop/mobile

**Features**:

```jsx
// Desktop: Grid layout dengan hover effect
// Mobile: Card layout yang compact

// Filter: "Semua", "Cafe", "Kuliner Lokal", "Dessert", "Resto"
```

---

#### PesananPage.jsx

**Fungsi**: Lihat riwayat pemesanan tiket Anda

- Daftar semua tiket yang dipesan (dari localStorage)
- Filter berdasarkan status
- Search berdasarkan nama
- Detail tiket & QR code untuk validasi
- Hanya visible untuk user yang login

---

#### CheckoutPage.jsx

**Fungsi**: Halaman pemesanan/pembayaran tiket

```jsx
import CheckoutPage from "./Pages/CheckoutPage";

const { state } = useLocation();
const data = state?.data; // Menerima data dari navigate state
```

**Features**:

- ✅ Tampil data tiket/destinasi yang dipilih
- ✅ Input quantity tiket dengan tombol +/−
- ✅ Kalkulasi total harga otomatis
- ✅ Check login user sebelum bayar
- ✅ Simpan order ke localStorage sementara
- ✅ Navigate ke `/success` setelah payment

**Data Flow**:

```jsx
// Dari DestinationDetail / BannerDetail:
navigate("/checkout", { state: { data } });

// Di CheckoutPage:
const { state } = useLocation();
const data = state?.data;
const [qty, setQty] = useState(1);
const total = (data?.price || 0) * qty;
```

---

#### SuccessPage.jsx

**Fungsi**: Konfirmasi pemesanan sukses dengan QR code generation

```jsx
import SuccessPage from "./Pages/SuccessPage";
import QRCode from "qrcode.react"; // QR code generation
```

**Features**:

- ✅ Tampil order summary (judul, harga, qty)
- ✅ Generate QR code unik dari order data (qrcode.react)
- ✅ Jika user login: simpan ke riwayat pesanan di localStorage
- ✅ Jika guest: form input email untuk kirim tiket
- ✅ Tombol "Lihat Riwayat" atau "Download Tiket"
- ✅ Share order via WhatsApp/Email (planned)

**QR Code Generation**:

```jsx
<QRCode
  value={JSON.stringify(order)}
  size={256}
  level="H"
  includeMargin={true}
  className="border rounded-lg"
/>
```

**Order Data Structure**:

```js
const order = {
  ...ticketData, // id, title, price, location, image, dll
  qty: number, // Jumlah tiket yang dipesan
  total: number, // Total harga (price * qty)
  userId: string, // Email user (jika login)
  createdAt: timestamp, // Waktu pemesanan
};
```

---

### 🧩 Components (Komponen)

#### User Components

##### Banner.jsx

**Fungsi**: Slider/carousel untuk banner promosi event

```jsx
import Banner from "../components/User/Banner";

<Banner banners={bannerData} />;
```

**Props Structure** (dari `bannerData`):

```js
{
  banners: Array of {
    id: number,
    type: "banner",
    title: string,                    // Judul event: "Wisata Jeep Malam"
    location: string,                 // Lokasi event
    description: string,              // Deskripsi detail event
    date: string,                     // Tanggal: "Kamis, 30 November 2026"
    startTime: string,                // Jam mulai: "19:30"
    endTime: string,                  // Jam berakhir: "23:00"
    duration: string,                 // Durasi: "3 jam 30 mnt"
    facilities: string[],             // Fasilitas: ["Jeep Eksklusif", "Guide", "Tiket"]
    price: number,                    // Harga dalam Rupiah
    image: {
      alt: string,
      webp: { sm, md, lg },
      jpeg: { sm, md, lg }
    }
  }
}
```

**Features**:

- ✅ Auto-slide setiap 4 detik
- ✅ Manual navigation dengan dots
- ✅ Hover effect zoom
- ✅ Gradient overlay dengan konten
- ✅ Display lengkap: judul, lokasi, harga, jam
- ✅ Responsive design mobile/desktop

---

#### TicketCard.jsx

**Fungsi**: Kartu tiket paket wisata dengan informasi ringkas

```jsx
import TicketCard from "../components/User/TicketCard";

<TicketCard ticket={ticketData} />;
```

**Props Structure** (dari `ticketPackages`):

```js
{
  ticket: {
    id: number,
    type: "ticket",
    title: string,           // Nama paket: "Negri Khayangan A"
    location: string,        // Lokasi: "Magelang Jawa Tengah"
    price: number,           // Harga dalam Rupiah
    facilities: string[],    // Array fasilitas: ["Akses Benteng", "Spot Foto Area"]
    description: string,     // Deskripsi detail
    image: {
      alt: string,
      webp: { sm, md, lg },
      jpeg: { sm, md, lg }
    }
  }
}
```

**Features**:

- ✅ Responsive (mobile/desktop)
- ✅ Display harga dalam format Rupiah
- ✅ List fasilitas
- ✅ Responsive image dengan webp + fallback
- ✅ Detail button untuk navigasi

---

##### DestinationCard.jsx

**Fungsi**: Kartu destinasi kuliner/wisata di halaman jelajahi

```jsx
import DestinationCard from "../components/User/DestinationCard";

<DestinationCard destination={destinationData} />;
```

**Props Structure** (dari `eateriesData`):

```js
{
  destination: {
    id: number,
    name: string,            // Nama tempat: "Kopi Senja Salatiga"
    category: string,        // Kategori: "Cafe", "Kuliner Lokal", "Dessert", "Resto"
    rating: number,          // Rating 1-5: 4.8
    priceRange: string,      // Range harga: "15k - 45k"
    distance: string,        // Jarak: "1.2 km"
    image: {
      alt: string,
      webp: { sm, md, lg },
      jpeg: { sm, md, lg }
    },
    tags: string[],          // Fitur/tags: ["Aesthetic", "Wifi", "Outdoor"]
    desc: string             // Deskripsi singkat
  }
}
```

**Features**:

- ✅ Display rating dengan bintang
- ✅ Price range & distance info
- ✅ Tag/fitur display
- ✅ Category badge
- ✅ Responsive image handling
- ✅ Click untuk detail page

---

##### BottomNav.jsx

**Fungsi**: Navigation bar untuk mobile & desktop

```jsx
import BottomNav from "../components/User/BottomNav";

<BottomNav />; // Standalone, no props
```

**Features**:

- ✅ Fixed bottom bar di mobile
- ✅ Sidebar di desktop (responsive)
- ✅ Active state indication
- ✅ React Router integration

**Navigation Items**:

- 🏠 Home → `/`
- 📄 Pesanan → `/pesanan`
- 🗺️ Jelajah → `/jelajahi`
- 👤 Account → `/account`

---

#### Admin Components

##### AdminDashboard.jsx

**Fungsi**: Layout wrapper untuk admin panel

```jsx
<AdminDashboard activeMenu="dashboard">
  <DashboardHome />
</AdminDashboard>
```

**Props**:

```js
{
  activeMenu: string, // "dashboard" | "scan" | "tiket" | "lapak" | "iklan" | "banner"
  children: ReactNode
}
```

---

##### AdminScan.jsx

**Fungsi**: QR code scanner untuk validasi tiket

**Features**:

- ✅ Real-time QR code scanning
- ✅ Camera permission handling
- ✅ Instant validation dengan API
- ✅ Success/error feedback

```jsx
// Workflow:
// 1. User klik "Aktifkan Kamera"
// 2. Arahkan kamera ke QR code
// 3. Otomatis scan dan validasi
// 4. Ubah status tiket menjadi "USED"
```

---

### 🎨 Services

#### ResponsiveImage.jsx

**Fungsi**: Component utility untuk optimasi gambar dengan responsive srcset dan format modern

```jsx
import ResponsiveImage from "../components/services/ResponsiveImage";

<ResponsiveImage
  imageSet={data.image}
  alt="Deskripsi gambar"
  className="w-full h-auto rounded-lg"
/>;
```

**Props**:

```js
{
  imageSet: {
    alt: string,                // Text alternatif untuk accessibility
    webp: {
      sm: "url-400px",         // Small (mobile): 400px
      md: "url-800px",         // Medium (tablet): 800px
      lg: "url-1200px"         // Large (desktop): 1200px
    },
    jpeg: {
      sm: "url-400px",         // JPEG fallback untuk browser lama
      md: "url-800px",
      lg: "url-1200px"
    }
  },
  alt: string,                 // Alt text
  className: string            // Tailwind classes
}
```

**Struktur Image Standard di Aplikasi**:

Semua image di `datahome.js` dan `jelajahidata.js` menggunakan struktur:

```js
image: {
  alt: "Deskripsi gambar",
  webp: {
    sm: "https://images.unsplash.com/...?w=400&fm=webp",
    md: "https://images.unsplash.com/...?w=800&fm=webp",
    lg: "https://images.unsplash.com/...?w=1200&fm=webp"
  },
  jpeg: {
    sm: "https://images.unsplash.com/...?w=400&fm=jpg",
    md: "https://images.unsplash.com/...?w=800&fm=jpg",
    lg: "https://images.unsplash.com/...?w=1200&fm=jpg"
  }
}
```

**Fitur Optimasi**:

- ✅ WebP format modern (hemat ~25% bandwidth)
- ✅ JPEG fallback untuk browser lama
- ✅ Lazy loading otomatis
- ✅ Responsive sizes berdasarkan breakpoint
- ✅ Async decoding untuk non-blocking render
- ✅ Picture element dengan source fallback

---

## 🛣️ Routing

Semua routes didefinisikan di `src/routes/AppRoutes.jsx` dengan struktur:

### Routing Structure

```
PublicLayout
├── Outlet (Pages tanpa sidebar)
└── BottomNav (Fixed bottom navigation)

ProtectedRoute
└── AdminDashboard
    └── Admin Pages (dengan sidebar)
```

### Public Routes (Tidak perlu login)

| Path                | Komponen     | Deskripsi                              |
| ------------------- | ------------ | -------------------------------------- |
| `/`                 | HomePage     | Halaman utama dengan banner            |
| `/jelajahi`         | JelajahiPage | Jelajahi destinasi & kuliner           |
| `/pesanan`          | PesananPage  | Riwayat pesanan tiket Anda             |
| `/detail/:type/:id` | DetailPage   | Detail tiket/destinasi/banner/jelajah  |
| `/checkout`         | CheckoutPage | Proses pemesanan (qty, total, payment) |
| `/success`          | SuccessPage  | Konfirmasi pesanan + generate QR code  |
| `/login`            | LoginPage    | Login user (untuk riwayat pesanan)     |
| `/profile`          | ProfilePage  | Halaman profil user                    |

**Dynamic Routes**:

- `/detail/ticket/1` - Detail tiket dengan ID 1
- `/detail/destination/2` - Detail destinasi dengan ID 2
- `/detail/banner/1` - Detail banner/event dengan ID 1
- `/detail/jelajah/1` - Detail tempat jelajah dengan ID 1

**Booking Flow**:

```
Home/Jelajahi Page
      ↓
DetailPage (Destination/Banner/Jelajah)
      ↓ (Klik "Pesan Sekarang")
CheckoutPage (input qty, lihat total)
      ↓ (Klik "Bayar Sekarang")
SuccessPage (konfirmasi + generate QR code)
      ↓ (Login: simpan ke riwayat, Guest: kirim email)
PesananPage / Email dengan tiket
```

### Admin Routes (Protected - Harus Login)

| Path            | Komponen      | Deskripsi                                 |
| --------------- | ------------- | ----------------------------------------- |
| `/admin`        | DashboardHome | Dashboard utama admin                     |
| `/admin/scan`   | AdminScan     | QR code scanner                           |
| `/admin/tiket`  | KelolaTiket   | CRUD tiket (Create, Read, Update, Delete) |
| `/admin/lapak`  | LapakIklan    | Manage lapak iklan                        |
| `/admin/iklan`  | Iklan         | Manage iklan                              |
| `/admin/banner` | Banner        | Manage banner                             |

### Layout Structure

#### PublicLayout

- Wraps semua public pages
- Auto-include `BottomNav` di semua halaman public
- Full-width background (`bg-gray-50`)

```jsx
<PublicLayout>
  <HomePage /> (with BottomNav)
  <JelajahiPage /> (with BottomNav)
  <PesananPage /> (with BottomNav) ...
</PublicLayout>
```

#### AdminDashboard + ProtectedRoute

- Wrapper untuk semua admin pages
- Include sidebar navigation
- Auth check (currently always true, need real auth)

```jsx
<ProtectedRoute>
  <AdminDashboard activeMenu="dashboard">
    <DashboardHome />
  </AdminDashboard>
</ProtectedRoute>
```

### Navigation Programmatis

```jsx
import { useNavigate } from "react-router-dom";

const MyComponent = () => {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate("/jelajahi")}>Jelajahi Sekarang</button>
  );
};

// Dengan parameters
<button onClick={() => navigate("/detail/ticket/1")}>
  Lihat Detail Tiket
</button>;
```

---

## 🎨 Styling dengan TailwindCSS

### Custom Theme & Color System

File: `tailwind.config.js`

**Current Configuration** (Default Tailwind):

```js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

### Warna Utama yang Digunakan

Sistem warna aplikasi berbasis Tailwind CSS default:

```
Primary (Teal):     #008080    → Buttons, links, active states
Success (Green):    #10b981    → Success messages, valid states
Danger (Red):       #ef4444    → Errors, delete actions
Warning (Amber):    #f59e0b    → Warnings, cautions
Info (Blue):        #3b82f6    → Info messages

Neutral Colors:
- Bg Light:         #f6f7f9    → Page background
- Bg White:         #ffffff    → Card background
- Text Dark:        #1f2937    → Main text color
- Text Gray:        #6b7280    → Secondary text
- Border:           #e5e7eb    → Border colors
```

### Contoh Styling Praktis

#### Button Styling

```jsx
// Primary Button
<button className="bg-[#008080] text-white px-4 py-2 rounded-xl font-bold hover:bg-[#005f5f] transition-colors">
  Pesan Sekarang
</button>

// Secondary Button
<button className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
  Lihat Detail
</button>
```

#### Card Styling

```jsx
<div className="bg-white rounded-[20px] border border-black/[0.07] p-4 shadow-sm hover:shadow-md transition-shadow">
  {/* Card content */}
</div>
```

#### Typography

```jsx
// Heading 1
<h1 className="text-3xl font-extrabold text-gray-900" style={{ fontFamily: "'Syne'" }}>
  Judul Besar
</h1>

// Body text
<p className="text-sm text-gray-600 leading-relaxed">
  Deskripsi panjang...
</p>
```

### Responsive Utilities

```jsx
{
  /* Mobile: flex column, Desktop: flex row */
}
<div className="flex flex-col md:flex-row gap-4">
  {/* Hidden di mobile, visible di desktop */}
  <div className="hidden md:block">Desktop Only</div>

  {/* Visible di mobile, hidden di desktop */}
  <div className="md:hidden">Mobile Only</div>
</div>;
```

---

## 📊 Data Management

### Static Data Files

#### datahome.js

Berisi data untuk halaman home dengan struktur detail:

**1. User Data**

```js
export const userData = {
  name: "Samsul", // Nama pengguna
  greeting: "Siap Berlibur ?", // Sapaan/greeting
  avatar: {
    alt: "Profile Picture Samsul",
    webp: { sm, md, lg }, // URL WebP responsive
    jpeg: { sm, md, lg }, // URL JPEG fallback
  },
};
```

**2. Banner Data** (Slider promosi)

```js
export const bannerData = [
  {
    id: 1,
    type: "banner",
    title: "Wisata Jeep Malam", // Judul event
    location: "Negeri Khayangan, Magelang", // Lokasi
    description: "Deskripsi event...", // Deskripsi lengkap
    date: "Kamis, 30 November 2026", // Tanggal event
    startTime: "19:30", // Jam mulai
    endTime: "23:00", // Jam berakhir
    facilities: ["Jeep Eksklusif", "Guide Berpengalaman", "Tiket masuk"],
    duration: "3 jam 30 mnt", // Durasi event
    price: 350000, // Harga (Rp)
    image: {
      alt: "Wisata Jeep Malam",
      webp: { sm, md, lg },
      jpeg: { sm, md, lg },
    },
  },
  // ... banner lainnya
];
```

**3. Ticket Packages** (Paket tiket wisata)

```js
export const ticketPackages = [
  {
    id: 1,
    type: "ticket",
    title: "Negri Khayangan A", // Nama paket
    location: "Magelang Jawa Tengah",
    price: 10500, // Harga normal
    facilities: ["Akses Benteng", "Spot Foto Area", "Parkir"],
    description: "Deskripsi detail paket tiket...",
    image: {
      alt: "Negri Khayangan A",
      webp: { sm, md, lg },
      jpeg: { sm, md, lg },
    },
  },
  // ... paket tiket lainnya
];
```

---

#### jelajahidata.js

Berisi data untuk halaman jelajahi destinasi & kuliner:

**Eateries Data** (Tempat makan & kafe)

```js
export const eateriesData = [
  {
    id: 1,
    name: "Kopi Senja Salatiga",         // Nama tempat
    category: "Cafe",                     // Kategori: Cafe, Kuliner Lokal, Dessert, Resto
    rating: 4.8,                          // Rating 1-5
    priceRange: "15k - 45k",             // Range harga
    distance: "1.2 km",                   // Jarak dari lokasi
    image: {
      alt: "Kopi Senja Salatiga",
      webp: { sm, md, lg },
      jpeg: { sm, md, lg }
    },
    tags: ["Aesthetic", "Wifi", "Outdoor"], // Tags/fitur
    desc: "Deskripsi singkat tempat..."
  },
  {
    id: 2,
    name: "Warung Sate Kelinci",
    category: "Kuliner Lokal",
    rating: 4.9,
    priceRange: "25k - 60k",
    distance: "3.5 km",
    image: { ... },
    tags: ["Legend", "Family", "Halal"],
    desc: "Deskripsi singkat..."
  },
  // ... eateries lainnya
]
```

**Data Categories** (Filter)

```js
// Kategori untuk filter di halaman jelajahi:
// "Semua", "Cafe", "Kuliner Lokal", "Dessert", "Resto"
```

---

#### dataNav.js

Navigation items untuk sidebar dan bottom navigation.

---

### API Integration (Axios)

#### Contoh: Order Tiket

```jsx
import axios from "axios";

const API_URL = "http://localhost:5000/api";

const orderTicket = async (ticketData) => {
  try {
    const response = await axios.post(`${API_URL}/order`, {
      guestName: ticketData.name,
      email: ticketData.email,
      ticketType: ticketData.type,
      visitDate: ticketData.date,
    });

    // response.data berisi QR code, ticket ID, dll
    return response.data;
  } catch (error) {
    console.error("Order gagal:", error);
    throw error;
  }
};
```

#### Contoh: Scan QR

```jsx
const scanTicket = async (qrCodeString) => {
  const response = await axios.post(`${API_URL}/scan`, {
    qrCodeString: qrCodeString,
  });
  return response.data;
};
```

---

## 🔐 Progressive Web App (PWA)

### Manifest & Service Worker

File: `public/manifest.json`

```json
{
  "name": "WisataKu",
  "short_name": "WisataKu",
  "description": "Aplikasi Pemesanan Tiket Wisata",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "theme_color": "#008080",
  "background_color": "#ffffff",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

### Cara Install PWA

1. Buka di Chrome/Edge/Firefox
2. Klik tombol "Install" di address bar
3. Pilih "Install app"
4. Aplikasi akan muncul di home screen

---

## ✅ Checklist Development

### Sebelum Push ke Production

- [ ] Jalankan `npm run lint` (no errors)
- [ ] Test di mobile & desktop
- [ ] Test offline functionality
- [ ] Clear console errors
- [ ] Update datahome.js dengan data real
- [ ] Cek semua links & routes berfungsi
- [ ] Optimalkan bundle size
- [ ] Test di slow 3G (DevTools)

### Build Optimization

```bash
# Analyze bundle size
npm run build --analyze

# Cek performance
npm run preview
# Buka DevTools > Lighthouse, run audit
```

---

## 🐛 Common Issues & Fixes

### 1. Axios CORS Error

**Error**: `Access to XMLHttpRequest blocked by CORS`
**Solusi**:

- Backend harus punya `app.use(cors())`
- Cek URL API sudah benar

### 2. Gambar tidak Load

**Error**: `404 not found` untuk gambar
**Solusi**:

- Cek URL di datahome.js & jelajahidata.js
- Gunakan absolute URL (https://...)
- Atau simpan di folder public/

### 3. React Router tidak bekerja

**Error**: Page tidak ganti saat navigate
**Solusi**:

- Import route di AppRoutes.jsx
- Pastikan Router wrapper di App.jsx
- Clear browser cache

### 4. TailwindCSS class tidak apply

**Error**: Styling tidak terlihat
**Solusi**:

- Pastikan di `tailwind.config.js` sudah include `src/**/*.{jsx,tsx}`
- Restart dev server
- Clear cache browser

---

## 💡 Common Patterns & Development Workflow

### Menambah Halaman Baru

**Step 1**: Buat file komponen di `src/Pages/`

```jsx
// src/Pages/NewPage.jsx
export default function NewPage() {
  return <div className="p-4">New Page Content</div>;
}
```

**Step 2**: Import dan tambahkan route di `src/routes/AppRoutes.jsx`

```jsx
import NewPage from "../Pages/NewPage";

// Di dalam <Routes>
<Route element={<PublicLayout />}>
  <Route path="/newpage" element={<NewPage />} />
</Route>;
```

**Step 3**: Tambahkan navigation item di `src/data/dataNav.js` (opsional)

### Menambah Data Baru

**Format Standard untuk Image Object**:

```js
image: {
  alt: "Deskripsi yang deskriptif",
  webp: {
    sm: "https://...",  // 400px width
    md: "https://...",  // 800px width
    lg: "https://..."   // 1200px width
  },
  jpeg: {
    sm: "https://...",
    md: "https://...",
    lg: "https://..."
  }
}
```

**Tambah Tiket Baru** ke `ticketPackages`:

```js
{
  id: 3,  // Increment ID
  type: "ticket",
  title: "Nama Paket Baru",
  location: "Lokasi",
  price: 15000,
  facilities: ["Fasilitas 1", "Fasilitas 2"],
  description: "Deskripsi detail...",
  image: { ... }  // Gunakan format image standard
}
```

**Tambah Destinasi Baru** ke `eateriesData`:

```js
{
  id: 4,
  name: "Nama Tempat",
  category: "Cafe", // atau "Kuliner Lokal", "Dessert", "Resto"
  rating: 4.5,
  priceRange: "10k - 30k",
  distance: "2.0 km",
  image: { ... },
  tags: ["Tag1", "Tag2"],
  desc: "Deskripsi singkat..."
}
```

### Menggunakan ResponsiveImage Component

Di mana pun ada image object, gunakan `ResponsiveImage`:

```jsx
import ResponsiveImage from "../components/services/ResponsiveImage";

// Dari data
const { image, title } = ticketData;

<ResponsiveImage
  imageSet={image}
  alt={title}
  className="w-full h-64 object-cover rounded-lg"
/>;
```

### API Integration Pattern

```jsx
import axios from "axios";
import { useState } from "react";

const API_BASE = "http://localhost:5000/api";

export default function MyComponent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/tickets`);
      // Handle response
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return <div>...</div>;
}
```

### Link vs Navigate untuk Routing

```jsx
// Untuk links di UI yang jarang berubah → gunakan Link
import { Link } from "react-router-dom";
<Link to="/jelajahi" className="text-blue-600">
  Jelajahi
</Link>;

// Untuk navigasi programmatik (setelah action) → gunakan navigate
import { useNavigate } from "react-router-dom";
const navigate = useNavigate();
const handleOrder = async () => {
  await createOrder();
  navigate("/pesanan");
};
```

---

## 📚 Learning Resources

- **React**: https://react.dev
- **React Router**: https://reactrouter.com/
- **TailwindCSS**: https://tailwindcss.com/
- **Vite**: https://vitejs.dev/
- **Axios**: https://axios-http.com/

---

## 🤝 Contributing

Ingin berkontribusi? Silakan:

1. Fork repository
2. Buat branch feature (`git checkout -b feature/amazing`)
3. Commit (`git commit -m 'Add feature'`)
4. Push (`git push origin feature/amazing`)
5. Buat Pull Request

---

## 🎟️ QR Code Generation di Success Page

### Implementasi

**Install**: `npm install qrcode.react`

**Usage**:

```jsx
import { useEffect, useState } from "react";
import QRCode from "qrcode.react";
import { getCurrentUser } from "../utils/auth";

const SuccessPage = () => {
  const [order, setOrder] = useState(null);
  const user = getCurrentUser();

  useEffect(() => {
    // Get order dari localStorage
    const data = localStorage.getItem("pendingOrder");
    if (data) setOrder(JSON.parse(data));
  }, []);

  return (
    <div className="success-container">
      <h1>Payment Success 🎉</h1>

      {/* QR Code */}
      {order && (
        <QRCode
          value={JSON.stringify(order)}
          size={256}
          level="H"
          includeMargin={true}
        />
      )}

      {/* Save to History (jika login) */}
      {user && (
        <button
          onClick={() => {
            const history = JSON.parse(localStorage.getItem("orders") || "[]");
            history.push({
              ...order,
              userId: user.email,
              createdAt: new Date(),
            });
            localStorage.setItem("orders", JSON.stringify(history));
          }}
        >
          Lihat Riwayat
        </button>
      )}
    </div>
  );
};
```

### Data dalam QR Code

QR code berisi JSON object lengkap order:

```json
{
  "id": 1,
  "type": "ticket",
  "title": "Paket Jeep Explore A",
  "location": "Negeri Khayangan, Magelang",
  "price": 350000,
  "qty": 2,
  "total": 700000,
  "createdAt": "2026-05-05T10:30:00Z",
  "userId": "user@email.com"
}
```

### Fitur QR Code

- ✅ Unique untuk setiap order
- ✅ Bisa di-scan oleh admin dengan `React QR Scanner`
- ✅ Size responsif (256px)
- ✅ Error correction level tinggi (H)
- ✅ Include margin untuk mudah di-scan

---

**Last Updated**: May 2026  
**Version**: 1.2.0 - Booking Flow + QR Code Integration  
**Made with ❤️ using React 19.2, TailwindCSS 3.4, & qrcode.react 3.1.4**
