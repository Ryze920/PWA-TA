# 🎨 Frontend WisataKu - Progressive Web App (v2.0)

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=flat&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.17-38B2AC?style=flat&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

**Frontend WisataKu** adalah aplikasi React modern yang responsif untuk pemesanan tiket wisata. Dibangun dengan teknologi terkini untuk memberikan pengalaman pengguna terbaik di semua perangkat, dengan fitur PWA (Progressive Web App), offline support, dan UI yang intuitif.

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

---

## ✨ Fitur

### 🎯 User Interface

- **Responsive Design** - Mobile-first design yang sempurna di semua ukuran (320px - 2560px)
- **Modern UI/UX** - TailwindCSS untuk styling yang konsisten & maintainable
- **Dark Mode Ready** - Siap untuk implementasi dark mode di masa depan
- **Loading Optimization** - Lazy loading untuk gambar dan komponen
- **Skeleton Loaders** - UX yang lebih baik saat loading data

### 🎫 Fitur Pemesanan

- **Browse Tiket & Destinasi** - Lihat paket tiket, destinasi wisata, dan jelajahi yang tersedia
- **Detail Page** - Informasi lengkap dengan image carousel & deskripsi sebelum pesan
- **Checkout** - Proses pemesanan interaktif dengan input quantity dan kalkulasi harga real-time
- **Payment Integration** - Integrasi Midtrans Snap untuk pembayaran yang aman
- **Generate QR Code** - QR code unik untuk setiap pemesanan sukses
- **Riwayat Pesanan** - Lihat semua pesanan Anda (user login)
- **Order Tracking** - Email & simpan order otomatis ke database

### 🗺️ Jelajahi Destinasi

- **Lihat Destinasi** - Daftar lengkap wisata, kuliner lokal, dan tempat menarik lainnya
- **Filter Kategori** - Cari berdasarkan tipe (Pantai, Pegunungan, Kafe, Restoran, dll)
- **Search Functionality** - Pencarian real-time untuk destinasi
- **Rating & Reviews** - Lihat rating dari setiap destinasi
- **Detail Lengkap** - Informasi kontak, social media, lokasi exact

### 👤 User Account

- **Registration** - Pendaftaran akun dengan validasi email
- **Login/Logout** - Autentikasi JWT untuk session management
- **Profile Management** - Edit profile, avatar, contact info
- **Forgot Password** - Reset password dengan OTP verification
- **Order History** - Lihat semua pesanan yang sudah dibuat

### 📱 Progressive Web App

- **Installable** - Install di home screen seperti native app
- **Offline Support** - Tetap berfungsi tanpa internet (caching)
- **Fast Loading** - Service worker untuk performa maksimal
- **Push Notifications** - Notifikasi untuk update pesanan & promosi
- **App Shell** - Instant load dengan cached resources

### 🎨 Admin Panel

- **Dashboard** - Analytics & overview penjualan
- **Manage Tickets** - CRUD ticket packages
- **Manage Destinations** - CRUD destinasi wisata
- **Manage Jelajahi** - CRUD tempat kuliner/wisata lokal
- **Manage Banners** - CRUD event/promotion banners
- **Manage Users** - Admin dapat manage user accounts
- **QR Scanner** - Real-time scan tiket dengan kamera
- **Reports** - View & export sales reports

---

## 🛠️ Tech Stack

```
Frontend Stack:
├── React 19.2.0              → UI Framework terbaru dengan hooks
├── React Router 7.12.0       → Client-side routing
├── Vite 7.2.4                → Build tool super cepat (ESM native)
├── TailwindCSS 3.4.17        → Utility-first CSS framework
├── Axios 1.13.2              → HTTP client dengan interceptors
├── QRCode.react 4.2.0        → QR code generation untuk tiket
├── React QR Scanner 2.5.1    → QR code scanner dari kamera
├── React Icons 5.6.0         → SVG icons library (6000+ icons)
├── Vite PWA Plugin 1.2.0     → Progressive Web App support
└── PostCSS + Autoprefixer    → CSS processing & vendor prefixes

Dev Tools:
├── ESLint 9.39.1             → Code quality & linting
├── Tailwind IntelliSense     → IDE support untuk Tailwind
└── Vite dev server           → HMR (Hot Module Reload)
```

---

## 📁 Struktur Folder

```
frontend-wisata/
├── src/
│   ├── Pages/                           # 📄 Halaman (Route Components)
│   │   ├── HomePage.jsx                 → Home dengan banner, tiket, promosi
│   │   ├── JelajahiPage.jsx            → Jelajahi destinasi & kuliner
│   │   ├── DetailPage.jsx              → Detail tiket/destinasi (dynamic)
│   │   ├── CheckoutPage.jsx            → Checkout & input quantity
│   │   ├── SuccessPage.jsx             → Konfirmasi pesanan + QR code
│   │   ├── PesananPage.jsx             → Riwayat pesanan user
│   │   ├── OrderDetailPage.jsx         → Detail order dengan QR
│   │   ├── ProfilePage.jsx             → User profile & settings
│   │   ├── LoginPage.jsx               → Login form
│   │   ├── RegisterPage.jsx            → Registration form
│   │   ├── ForgotPasswordPage.jsx      → Password reset
│   │   ├── AboutUsPage.jsx             → About halaman
│   │   └── Admin/                      → Admin Pages
│   │       ├── DashboardHome.jsx       → Admin dashboard home
│   │       ├── KelolaTiket.jsx         → Manage tickets
│   │       ├── KelolaDestinasi.jsx     → Manage destinations
│   │       ├── KelolaJelajahi.jsx      → Manage jelajahi
│   │       ├── KelolaUser.jsx          → Manage users
│   │       └── Banner.jsx              → Manage banners
│   │
│   ├── components/                      # 🧩 Komponen Reusable
│   │   ├── User/                        → User interface components
│   │   │   ├── Banner.jsx              → Slider/carousel banner promosi
│   │   │   ├── TicketCard.jsx          → Kartu tiket paket
│   │   │   ├── DestinationCard.jsx     → Kartu destinasi dengan rating
│   │   │   ├── SkeletonCard.jsx        → Loading skeleton
│   │   │   └── BottomNav.jsx           → Bottom nav (mobile) & sidebar (desktop)
│   │   ├── Admin/                       → Admin panel components
│   │   │   ├── AdminDashboard.jsx      → Layout admin dengan sidebar
│   │   │   ├── AdminScan.jsx           → QR code scanner
│   │   │   ├── LoadingSpinner.jsx      → Loading indicator
│   │   │   └── (komponen lainnya)
│   │   ├── services/
│   │   │   └── ResponsiveImage.jsx    → Image optimization component
│   │   └── DetailCard/                 → Detail page components
│   │
│   ├── routes/                         # 🛣️ Routing
│   │   └── AppRoutes.jsx              → Route definitions & layout wrapper
│   │
│   ├── data/                           # 📊 Static Data (deprecated, gunakan API)
│   │   ├── dataNav.js                 → Navigation items
│   │   └── (legacy data files)
│   │
│   ├── services/                       # 🔌 API Services
│   │   ├── api.js                     → Axios instance & config
│   │   ├── authApi.js                 → Auth endpoints
│   │   ├── bannerApi.js               → Banner endpoints
│   │   ├── dashboardApi.js            → Dashboard analytics
│   │   ├── destinationApi.js          → Destination endpoints (expected)
│   │   ├── jelajahiApi.js             → Jelajahi endpoints (expected)
│   │   ├── ticketApi.js               → Ticket endpoints
│   │   ├── orderApi.js                → Order endpoints
│   │   ├── paymentApi.js              → Payment endpoints
│   │   ├── adminUserApi.js            → Admin user management
│   │   └── (service files lainnya)
│   │
│   ├── utils/                          # 🛠️ Utility Functions
│   │   ├── auth.js                    → Auth helpers (getCurrentUser, etc)
│   │   ├── format.js                  → Format currency, date, etc
│   │   └── (helper functions)
│   │
│   ├── assets/                         # 🖼️ Static Assets
│   │   └── (images, icons, fonts)
│   │
│   ├── layout/
│   │   └── PublicLayout.jsx           → Layout wrapper untuk public pages
│   │
│   ├── Image/                          # 📸 Image Assets
│   │   └── (project images)
│   │
│   ├── App.jsx                         # 🎯 Root Component
│   ├── App.css                         # 🎨 Global App Styles (optional)
│   ├── index.css                       # 🎨 Global Styles
│   └── main.jsx                        # ⚙️ Entry Point
│
├── public/                             # 📦 Public Assets
│   ├── manifest.json                   → PWA manifest
│   ├── favicon.ico
│   ├── robots.txt
│   └── (static files & assets)
│
├── vite.config.js                     # ⚙️ Vite Configuration (PWA, React plugin)
├── tailwind.config.js                 # 🎨 TailwindCSS Theme
├── postcss.config.js                  # 🔧 PostCSS Config (autoprefixer)
├── eslint.config.js                   # ✅ ESLint Rules
├── .env.example                       # 📝 Environment template
├── package.json                       # 📦 Dependencies
└── README.md                          # 📖 Dokumentasi
```

---

## 🚀 Instalasi Cepat

### Prerequisites

- Node.js v16+ (direkomendasikan v18+)
- npm v8+ atau yarn v1.22+

### Step 1: Clone & Enter Directory

```bash
cd frontend-wisata
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Setup Environment Variables

```bash
# Buat file .env.local
cat > .env.local << EOF
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=WisataKu
VITE_APP_VERSION=2.0.0
EOF
```

Atau copy dari `.env.example`:

```bash
cp .env.example .env.local
```

### Step 4: Jalankan Dev Server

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

**Features**:

- Hot reload aktif (HMR - Hot Module Reload)
- Source maps untuk debugging
- Slower initial build tapi DX lebih baik
- Dev server di `http://localhost:5173`

### Production Build

```bash
npm run build
```

**Output**:

- Optimasi code (minify, tree-shake)
- Output di folder `dist/`
- Ready untuk deploy ke production

### Preview Build

```bash
npm run preview
```

- Preview hasil build secara lokal
- Berguna untuk testing sebelum deploy
- Jalankan di `http://localhost:4173`

### Linting & Code Quality

```bash
npm run lint
```

- Check code quality dengan ESLint
- Detect bugs dan style issues
- Fix issues otomatis (jika possible)

---

## 🧩 Komponen Utama

### 📄 Pages (Halaman)

#### HomePage.jsx

**Fungsi**: Halaman utama aplikasi

**Features**:

- Greeting message sesuai waktu (Pagi/Siang/Malam)
- Banner slider dengan auto-play & manual navigation
- Featured tickets yang sedang trending
- Jelajahi section dengan scroll horizontal
- Call-to-action untuk checkout

**Data Source**: API (`/api/tickets`, `/api/banners`, `/api/jelajahi`)

---

#### JelajahiPage.jsx

**Fungsi**: Jelajahi destinasi wisata dan kuliner lokal

**Features**:

- Grid layout responsive (1 kolom mobile, 2-4 kolom desktop)
- Filter kategori dinamis
- Search functionality real-time
- Skeleton loading selama fetch data
- Infinite scroll atau pagination (TBD)

**Categories**:

- Pantai
- Pegunungan
- Kafe & Dessert
- Restoran Lokal
- Tempat Wisata Lainnya

---

#### DetailPage.jsx

**Fungsi**: Halaman detail untuk tiket, destinasi, banner, atau jelajahi

**Dynamic Routing**: `/detail/:type/:id`

**Supported Types**:

- `ticket` → Detail tiket package
- `destination` → Detail destinasi
- `banner` → Detail event/promo
- `jelajahi` → Detail tempat kuliner/wisata

**Features**:

- Image carousel dengan thumbnails
- Deskripsi lengkap & facilities list
- Price & rating display
- Related items suggestion
- "Pesan Sekarang" button → navigate ke checkout

---

#### CheckoutPage.jsx

**Fungsi**: Halaman pemesanan dengan input quantity & payment

**Data Flow**:

```javascript
// Dari DetailPage atau TicketCard:
navigate("/checkout", { state: { data } });

// Di CheckoutPage:
const { state } = useLocation();
const { data } = state || {};
```

**Features**:

- ✅ Display product info (nama, harga, gambar)
- ✅ Quantity selector dengan +/− buttons
- ✅ Auto-calculate total price
- ✅ Check login status → redirect ke login jika belum
- ✅ Validasi form sebelum submit
- ✅ Call API untuk create order
- ✅ Integrate Midtrans Snap untuk pembayaran
- ✅ Save temporary order ke local storage

**Payment Flow**:

```
User input qty → Calculate total → Click "Bayar"
→ API create order (status: PENDING)
→ Get snapToken → Open Midtrans modal
→ User pay → Webhook update order (status: PAID, generate qrToken)
→ Redirect ke success page
```

---

#### SuccessPage.jsx

**Fungsi**: Konfirmasi pemesanan sukses dengan QR code generation

**Features**:

- ✅ Order summary (title, price, qty, total)
- ✅ Generate QR code unik dari order data (qrcode.react)
- ✅ Display QR code untuk print atau save
- ✅ Jika user login: auto-save ke riwayat pesanan
- ✅ Jika guest: form untuk input email (kirim tiket via email)
- ✅ Tombol action (Download, Share, View History)

**QR Code Encoding**:

```javascript
const qrValue = JSON.stringify({
  orderId: order.id,
  qrToken: order.qrToken, // JWT token untuk validasi
  timestamp: Date.now(),
});

<QRCode value={qrValue} size={256} level="H" />;
```

---

#### PesananPage.jsx

**Fungsi**: Lihat riwayat pesanan (hanya untuk user login)

**Features**:

- ✅ List semua order user
- ✅ Filter by status (PENDING, PAID, USED, CANCELLED)
- ✅ Search by order title
- ✅ Sort by date (newest/oldest)
- ✅ Click order → lihat detail & QR code
- ✅ Action buttons: Download tiket, Share, Cancel order

---

#### ProfilePage.jsx

**Fungsi**: Manage user profile & settings

**Features**:

- ✅ Display user info (name, email, avatar)
- ✅ Edit profile form
- ✅ Change password
- ✅ Avatar upload
- ✅ Account preferences
- ✅ Logout button

---

#### Auth Pages (Login, Register, ForgotPassword)

**LoginPage.jsx**:

- Email & password input
- "Forgot password?" link
- "Don't have account?" → Register link
- Remember me checkbox (optional)
- Error handling & validation

**RegisterPage.jsx**:

- Name, email, password input
- Password confirmation
- Terms & conditions checkbox
- "Already have account?" → Login link
- Email validation

**ForgotPasswordPage.jsx**:

- Email input
- Request OTP button
- OTP verification
- New password input
- Password reset confirmation

---

### 🧩 Components (Komponen Reusable)

#### User Components

##### Banner.jsx

**Fungsi**: Slider/carousel untuk banner promosi event

```jsx
<Banner banners={bannerData} />
```

**Props**:

- `banners` (Array) - Array of banner objects

**Banner Object Structure**:

```javascript
{
  id: UUID,
  title: "Event Title",
  location: "Location",
  description: "Deskripsi",
  date: "2026-12-25",
  startTime: "10:00",
  price: 50000,
  image: {
    alt: "Banner alt text",
    webp: "...",
    jpeg: "...",
    sources: [...]
  }
}
```

**Features**:

- ✅ Auto-slide setiap 4-5 detik
- ✅ Manual navigation dengan arrow buttons & dots
- ✅ Hover effect (zoom, gradient overlay)
- ✅ Responsive design (full-width mobile, container desktop)
- ✅ Touch swipe support (mobile)
- ✅ Display lengkap: title, location, price, time
- ✅ Click untuk navigate ke detail page

---

##### TicketCard.jsx

**Fungsi**: Kartu tiket paket wisata dengan informasi ringkas

```jsx
<TicketCard ticket={ticketData} />
```

**Props**:

- `ticket` (Object) - Ticket package data

**Ticket Object Structure**:

```javascript
{
  id: UUID,
  title: "Tiket Reguler",
  location: "Pantai Parangtritis",
  price: 150000,
  facilities: ["Makan", "Asuransi", "Transport"],
  image: {
    alt: "Ticket image",
    webp: "...",
    jpeg: "..."
  },
  isActive: true
}
```

**Features**:

- ✅ Responsive (mobile: 1 kolom, desktop: 2-3 kolom)
- ✅ Display harga dalam format Rupiah
- ✅ List fasilitas dengan icons
- ✅ Responsive image dengan webp + jpeg fallback
- ✅ "Lihat Detail" & "Pesan" buttons
- ✅ Hover effect (shadow, scale)
- ✅ Loading skeleton saat fetch

---

##### DestinationCard.jsx

**Fungsi**: Kartu destinasi kuliner/wisata

```jsx
<DestinationCard destination={destinationData} />
```

**Props**:

- `destination` (Object) - Destination data

**Destination Object Structure**:

```javascript
{
  id: UUID,
  name: "Pantai Jatimlah",
  category: "Pantai",
  rating: 4.5,
  priceRange: "50k-200k",
  distance: "12 km",
  location: "Alamat lengkap",
  tags: ["Family-friendly", "Photography", "Swimming"],
  image: {
    alt: "Destination image",
    webp: "...",
    jpeg: "..."
  },
  isActive: true
}
```

**Features**:

- ✅ Display rating dengan star icons
- ✅ Price range & distance info
- ✅ Tags/category display
- ✅ Category badge color-coded
- ✅ Responsive image handling
- ✅ Click untuk navigate ke detail page
- ✅ Hover effect animation

---

##### SkeletonCard.jsx

**Fungsi**: Loading placeholder saat fetch data

**Features**:

- ✅ Animated shimmer effect
- ✅ Matches actual card dimensions
- ✅ Smooth loading experience

---

##### BottomNav.jsx

**Fungsi**: Navigation bar untuk mobile & desktop

**Features**:

- ✅ Fixed bottom bar di mobile (height: 60px)
- ✅ Sidebar di desktop (width: 250px) dengan hamburger toggle
- ✅ Active state indication dengan underline/highlight
- ✅ React Router integration untuk active link detection
- ✅ Icons dari React Icons
- ✅ Smooth transition antar halaman

**Navigation Items**:
| Icon | Label | Path | Auth Required |
|------|-------|------|---------------|
| 🏠 | Home | `/` | ❌ |
| 📄 | Pesanan | `/pesanan` | ✅ |
| 🗺️ | Jelajah | `/jelajahi` | ❌ |
| 👤 | Profile | `/profile` | ✅ |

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

- `activeMenu` (String) - Sidebar active menu
- `children` (ReactNode) - Page content

**Menu Items**:

- Dashboard
- Scan Tiket
- Kelola Tiket
- Kelola Destinasi
- Kelola Jelajahi
- Kelola Pengguna
- Kelola Banner
- Logout

---

##### AdminScan.jsx

**Fungsi**: QR code scanner untuk validasi tiket

**Workflow**:

1. Click "Aktifkan Kamera"
2. Browser minta camera permission
3. Point kamera ke QR code
4. Auto-scan & API call validation
5. Show result (success/error)

**Features**:

- ✅ Real-time QR code detection (qr-scanner library)
- ✅ Camera permission handling
- ✅ Instant validation dengan API
- ✅ Success (green) / Error (red) feedback
- ✅ Audio beep pada successful scan
- ✅ Fallback file upload jika browser tidak support camera

---

##### DashboardHome.jsx

**Fungsi**: Dashboard home dengan analytics

**Displays**:

- Total penjualan (harian, mingguan, bulanan)
- Recent orders
- Top performing products
- Charts & graphs
- Quick actions

---

##### KelolaTiket.jsx, KelolaDestinasi.jsx, KelolaJelajahi.jsx, KelolaUser.jsx

**Fungsi**: CRUD interface untuk manage data

**Features**:

- ✅ Table/grid display dengan sort & filter
- ✅ Search functionality
- ✅ Add button → modal form
- ✅ Edit → open modal dengan pre-filled data
- ✅ Delete → confirmation dialog
- ✅ Pagination (10-50 items per page)
- ✅ Image upload integration
- ✅ Form validation

---

#### LoadingSpinner.jsx

**Fungsi**: Loading indicator untuk async operations

**Features**:

- ✅ Centered spinner dengan gradient
- ✅ Optional message text
- ✅ Can be full-screen overlay atau inline

---

### 🎨 Services (API Integration)

#### api.js

**Fungsi**: Axios instance dengan konfigurasi global

```javascript
import api from "../services/api";

// Auto-add Authorization header jika user login
// Error interceptor untuk handle 401/403
// Request interceptor untuk add token
```

---

#### authApi.js

**Fungsi**: Authentication endpoints

```javascript
export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/me'),
  logout: () => // clear localStorage
};
```

---

#### orderApi.js, ticketApi.js, destinationApi.js, etc.

**Fungsi**: CRUD endpoints untuk setiap resource

**Pattern**:

```javascript
export const {resource}Api = {
  getAll: () => api.get('/{resource}'),
  getById: (id) => api.get(`/{resource}/${id}`),
  create: (data) => api.post('/{resource}', data),
  update: (id, data) => api.put(`/{resource}/${id}`, data),
  delete: (id) => api.delete(`/{resource}/${id}`)
};
```

---

### 🎨 Services (ResponsiveImage.jsx)

#### ResponsiveImage.jsx

**Fungsi**: Component untuk optimasi gambar dengan responsive srcset

```jsx
import ResponsiveImage from "../components/services/ResponsiveImage";

<ResponsiveImage
  imageSet={data.image}
  alt="Product image"
  className="w-full h-auto rounded-lg"
/>;
```

**Props**:

- `imageSet` (Object) - Struktur gambar
- `alt` (String) - Alt text
- `className` (String) - Tailwind classes

**Image Structure Standar**:

```javascript
image: {
  alt: "Deskripsi gambar",
  webp: "path/to/image.webp",
  jpeg: "path/to/image.jpg",
  sources: [
    { srcSet: "path/small.webp 1x, path/small@2x.webp 2x", sizes: "(max-width: 640px) 100vw" },
    { srcSet: "path/medium.webp 1x, path/medium@2x.webp 2x", sizes: "(max-width: 1024px) 100vw" },
    { srcSet: "path/large.webp 1x, path/large@2x.webp 2x", sizes: "100vw" }
  ]
}
```

**Fitur Optimasi**:

- ✅ WebP format modern (hemat ~25% bandwidth)
- ✅ JPEG fallback untuk browser lama
- ✅ Lazy loading otomatis (native loading="lazy")
- ✅ Responsive srcset berdasarkan breakpoint
- ✅ Async decoding (non-blocking render)
- ✅ Picture element dengan source fallback
- ✅ Native image formats selection

---

## 🛣️ Routing (AppRoutes.jsx)

### Layout Structure

```
<BrowserRouter>
  ├── PublicLayout
  │   ├── BottomNav (fixed or sidebar)
  │   └── <Outlet> (Page content)
  └── ProtectedRoute
      └── AdminDashboard
          └── <Outlet> (Admin page content)
```

### Public Routes (Tidak perlu login)

| Path                | Component          | Deskripsi                           |
| ------------------- | ------------------ | ----------------------------------- |
| `/`                 | HomePage           | Halaman utama dengan banner & tiket |
| `/jelajahi`         | JelajahiPage       | Jelajahi destinasi & kuliner        |
| `/detail/:type/:id` | DetailPage         | Dynamic detail page                 |
| `/checkout`         | CheckoutPage       | Proses pemesanan                    |
| `/success`          | SuccessPage        | Konfirmasi pesanan + QR             |
| `/login`            | LoginPage          | Login user                          |
| `/register`         | RegisterPage       | Registration                        |
| `/forgot-password`  | ForgotPasswordPage | Password reset                      |
| `/about`            | AboutUsPage        | About halaman                       |

### Protected Routes (Perlu login)

| Path         | Component       | Deskripsi       |
| ------------ | --------------- | --------------- |
| `/profile`   | ProfilePage     | User profile    |
| `/pesanan`   | PesananPage     | Riwayat pesanan |
| `/order/:id` | OrderDetailPage | Detail order    |

### Admin Routes (Perlu admin role)

| Path               | Component       | Deskripsi           |
| ------------------ | --------------- | ------------------- |
| `/admin`           | DashboardHome   | Admin dashboard     |
| `/admin/scan`      | AdminScan       | QR scanner          |
| `/admin/tiket`     | KelolaTiket     | Manage tickets      |
| `/admin/destinasi` | KelolaDestinasi | Manage destinations |
| `/admin/jelajahi`  | KelolaJelajahi  | Manage jelajahi     |
| `/admin/user`      | KelolaUser      | Manage users        |
| `/admin/banner`    | Banner          | Manage banners      |

### Dynamic Routes

```
/detail/ticket/550e8400...     → Detail tiket package
/detail/destination/550e8400...→ Detail destinasi
/detail/banner/550e8400...     → Detail event/promo
/detail/jelajahi/550e8400...   → Detail tempat kuliner
```

### Booking Flow Diagram

```
HomePage / JelajahiPage
    ↓
DetailPage (View product info)
    ↓ [Click "Pesan Sekarang"]
CheckoutPage (Input qty, review total)
    ↓ [Click "Bayar Sekarang"]
Midtrans Snap Modal (Payment)
    ↓ [User pay successfully]
SuccessPage (Confirmation + QR Code)
    ↓
[User login] → PesananPage / Email with ticket
[Guest] → Form input email
```

---

## 🎨 Styling

### TailwindCSS Configuration

**File**: `tailwind.config.js`

**Features**:

- Custom colors & spacing
- Extended breakpoints
- Dark mode support (class-based)
- Plugin integrations

**Breakpoints**:

```
sm:  640px   (smartphone landscape)
md:  768px   (tablet)
lg:  1024px  (laptop)
xl:  1280px  (desktop)
2xl: 1536px  (large desktop)
```

**Global Styles**: `src/index.css`

```css
@tailwind base; /* Tailwind reset & base styles */
@tailwind components; /* Component utilities */
@tailwind utilities; /* Utility classes */

/* Custom CSS variables & fonts */
```

---

## 🔑 Env Variables

**File**: `.env.local`

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api

# App Configuration
VITE_APP_NAME=WisataKu
VITE_APP_VERSION=2.0.0
VITE_APP_DESCRIPTION=Aplikasi Pemesanan Tiket Wisata

# Feature Flags (optional)
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_PWA=true
VITE_ENABLE_PUSH_NOTIFICATIONS=true
```

---

## 📦 Dependencies

Lihat `package.json` untuk semua dependencies dengan versi spesifik:

**Production**:

- react, react-dom, react-router-dom
- vite (build tool)
- tailwindcss (styling)
- axios (HTTP client)
- qrcode.react (QR generation)
- @yudiel/react-qr-scanner (QR scanning)
- react-icons (icon library)
- vite-plugin-pwa (PWA support)

**Development**:

- @vitejs/plugin-react
- eslint, eslint-plugin-react-hooks
- tailwindcss, postcss, autoprefixer

---

## 🚀 Performance Optimization

### Code Splitting

- React Router automatic code splitting
- Lazy load admin pages

### Image Optimization

- WebP format dengan JPEG fallback
- Responsive srcset generation
- Native lazy loading

### Caching

- Service Worker caching (PWA)
- Browser cache headers
- Vite asset fingerprinting

---

## 🧪 Testing & Development

### Development Server

```bash
npm run dev
```

- Runs on `http://localhost:5173`
- Auto-reload on file changes
- Source maps untuk debugging

### Production Build

```bash
npm run build
```

- Creates optimized `dist/` folder
- Ready untuk deployment

### Browser DevTools

- React DevTools extension
- Redux DevTools (jika diperlukan)
- Network tab untuk API debugging

---

## 📚 Referensi & Dokumentasi

- React: https://react.dev/
- React Router: https://reactrouter.com/
- Vite: https://vitejs.dev/
- TailwindCSS: https://tailwindcss.com/
- Axios: https://axios-http.com/
- QRCode.react: https://www.npmjs.com/package/qrcode.react
- React Icons: https://react-icons.github.io/react-icons/

---

## ✅ Checklist Fitur v2.0

- [x] Authentication (JWT-based)
- [x] User registration & login
- [x] Responsive design
- [x] Product browsing & detail pages
- [x] Checkout dengan quantity selection
- [x] QR code generation
- [x] Order history
- [x] User profile management
- [x] Admin dashboard
- [x] Admin CRUD operations
- [x] QR code scanner
- [x] PWA support
- [x] Email integration (backend)
- [x] Push notifications (backend)
- [x] Image optimization
- [ ] Payment dashboard
- [ ] Advanced analytics
- [ ] Dark mode UI

---

**Last Updated**: 2026-06-05
**Version**: v2.0
**Status**: Production Ready ✅
**Demo**: https://wisataku-demo.vercel.app (TBD)
