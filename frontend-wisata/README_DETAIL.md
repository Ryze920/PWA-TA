# 🎨 Frontend WisataKu - Progressive Web App (v2.0)

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=flat&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.17-38B2AC?style=flat&logo=tailwind-css)
![PWA](https://img.shields.io/badge/PWA-Ready-blue?style=flat)

Aplikasi React modern yang responsif untuk pemesanan tiket wisata. Dibangun dengan teknologi terkini untuk memberikan pengalaman pengguna terbaik di semua perangkat, dengan fitur PWA, offline support, dan UI intuitif.

---

## 📋 Daftar Isi

1. [Quick Start](#-quick-start)
2. [Instalasi Lengkap](#-instalasi-lengkap)
3. [Struktur Folder Detail](#-struktur-folder-detail)
4. [Dokumentasi Komponen](#-dokumentasi-komponen)
5. [Panduan Routing](#-panduan-routing)
6. [API Services](#-api-services)
7. [Styling & Theme](#-styling--theme)
8. [PWA & Offline](#-pwa--offline)
9. [Development](#-development)
10. [Troubleshooting](#-troubleshooting)

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup environment (copy dari .env.example)
cp .env.example .env.local

# 3. Edit .env.local dengan API URL
VITE_API_URL=http://localhost:5000/api

# 4. Jalankan dev server
npm run dev

# Aplikasi berjalan di http://localhost:5173
```

---

## 📦 Instalasi Lengkap

### Prerequisites

- Node.js v18+ ([Download](https://nodejs.org/))
- npm v8+ atau yarn v1.22+
- Backend WisataKu sudah berjalan di localhost:5000

### Step 1: Persiapan

```bash
cd frontend-wisata
```

### Step 2: Install Dependencies

```bash
npm install
# atau
yarn install
```

### Step 3: Setup Environment Variables

Buat file `.env.local`:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api

# App Configuration (optional)
VITE_APP_NAME=WisataKu
VITE_APP_VERSION=2.0.0
VITE_APP_ENV=development

# Enable PWA (optional)
VITE_PWA_ENABLED=true
```

### Step 4: Jalankan Development Server

```bash
npm run dev
```

Aplikasi akan membuka di `http://localhost:5173`

### Step 5: Build untuk Production

```bash
npm run build

# Preview build hasil
npm run preview
```

---

## 📁 Struktur Folder Detail

```
frontend-wisata/
│
├── 📄 README.md                           # Dokumentasi
├── 📄 package.json                        # Dependencies
├── 📄 vite.config.js                      # Vite configuration
├── 📄 tailwind.config.js                  # TailwindCSS configuration
├── 📄 postcss.config.js                   # PostCSS configuration
├── 📄 eslint.config.js                    # ESLint rules
├── 📄 .env.example                        # Environment template
├── 📄 index.html                          # HTML entry point
│
├── src/
│   ├── main.jsx                           # ⚙️ Application entry point
│   ├── App.jsx                            # 🎯 Root component
│   ├── index.css                          # 🎨 Global styles
│   │
│   ├── Pages/                             # 📄 Route Pages (Halaman)
│   │   ├── HomePage.jsx                   ├─ Home dengan banner, tiket featured
│   │   ├── JelajahiPage.jsx               ├─ Jelajahi destinasi & kuliner
│   │   ├── DetailPage.jsx                 ├─ Detail tiket/destinasi (dynamic route)
│   │   ├── CheckoutPage.jsx               ├─ Checkout & input quantity
│   │   ├── SuccessPage.jsx                ├─ Order success + QR code
│   │   ├── PesananPage.jsx                ├─ User order history
│   │   ├── OrderDetailPage.jsx            ├─ Detail single order
│   │   ├── LoginPage.jsx                  ├─ Login form
│   │   ├── RegisterPage.jsx               ├─ Registration form
│   │   ├── ForgotPasswordPage.jsx         ├─ Password reset OTP
│   │   ├── ProfilePage.jsx                ├─ User profile & settings
│   │   ├── AboutUsPage.jsx                ├─ About page
│   │   │
│   │   └── Admin/                         ├─ 👨‍💼 Admin Pages
│   │       ├── DashboardHome.jsx          │  ├─ Admin dashboard home
│   │       ├── KelolaTiket.jsx            │  ├─ Manage ticket packages (CRUD)
│   │       ├── KelolaDestinasi.jsx        │  ├─ Manage destinations (CRUD)
│   │       ├── KelolaJelajahi.jsx         │  ├─ Manage jelajahi places (CRUD)
│   │       ├── KelolaUser.jsx             │  ├─ Manage users
│   │       ├── ManageBanner.jsx           │  ├─ Manage banners/events (CRUD)
│   │       └── AdminScan.jsx              │  └─ QR code scanner
│   │
│   ├── components/                        # 🧩 Reusable Components
│   │   ├── User/                          ├─ 👥 User-facing components
│   │   │   ├── Banner.jsx                 │  ├─ Slider/carousel for banners
│   │   │   ├── TicketCard.jsx             │  ├─ Ticket package card
│   │   │   ├── DestinationCard.jsx        │  ├─ Destination card with rating
│   │   │   ├── SkeletonCard.jsx           │  ├─ Skeleton loading
│   │   │   ├── BottomNav.jsx              │  ├─ Mobile bottom nav
│   │   │   ├── JelajahiCard.jsx           │  ├─ Jelajahi place card
│   │   │   └── (more components)          │  └─ ...
│   │   │
│   │   ├── Admin/                         ├─ 👨‍💼 Admin components
│   │   │   ├── AdminDashboard.jsx         │  ├─ Admin layout wrapper
│   │   │   ├── AdminScan.jsx              │  ├─ QR scanner interface
│   │   │   ├── LoadingSpinner.jsx         │  ├─ Loading indicator
│   │   │   ├── Sidebar.jsx                │  ├─ Admin sidebar navigation
│   │   │   └── (more components)          │  └─ ...
│   │   │
│   │   ├── DetailCard/                    ├─ Detail page components
│   │   │   ├── ImageCarousel.jsx          │  ├─ Image slider
│   │   │   ├── ReviewSection.jsx          │  ├─ Reviews/ratings
│   │   │   └── (more components)          │  └─ ...
│   │   │
│   │   ├── services/                      ├─ Service components
│   │   │   ├── ResponsiveImage.jsx        │  ├─ Responsive image with srcset
│   │   │   ├── LoadingScreen.jsx          │  ├─ Full screen loading
│   │   │   └── (more components)          │  └─ ...
│   │   │
│   │   └── Common/                        └─ Common components
│   │       ├── Header.jsx                    ├─ Header/navbar
│   │       ├── Footer.jsx                    ├─ Footer
│   │       ├── Modal.jsx                     ├─ Modal dialog
│   │       ├── Alert.jsx                     ├─ Alert messages
│   │       └── (more components)             └─ ...
│   │
│   ├── routes/                            # 🛣️ Routing Configuration
│   │   └── AppRoutes.jsx                  └─ Route definitions & layout wrapper
│   │
│   ├── services/                          # 🔌 API Service Clients
│   │   ├── api.js                         ├─ Axios instance & config
│   │   ├── authApi.js                     ├─ Authentication endpoints
│   │   ├── ticketApi.js                   ├─ Ticket endpoints
│   │   ├── destinationApi.js              ├─ Destination endpoints
│   │   ├── jelajahiApi.js                 ├─ Jelajahi endpoints
│   │   ├── bannerApi.js                   ├─ Banner endpoints
│   │   ├── orderApi.js                    ├─ Order endpoints
│   │   ├── paymentApi.js                  ├─ Payment endpoints
│   │   ├── uploadApi.js                   ├─ Upload endpoints
│   │   ├── adminUserApi.js                ├─ Admin user management
│   │   ├── dashboardApi.js                ├─ Dashboard analytics
│   │   ├── offlineSaleApi.js              ├─ Offline sales endpoints
│   │   ├── reportApi.js                   ├─ Report generation
│   │   └── notificationApi.js             └─ Notification endpoints
│   │
│   ├── utils/                             # 🛠️ Utility Functions
│   │   ├── auth.js                        ├─ Auth helpers (getCurrentUser, etc)
│   │   ├── format.js                      ├─ Format currency, date, etc
│   │   ├── validation.js                  ├─ Input validation helpers
│   │   ├── storage.js                     ├─ LocalStorage helpers
│   │   └── (more utils)                   └─ ...
│   │
│   ├── layout/                            # 📐 Layout Wrappers
│   │   ├── PublicLayout.jsx               ├─ Public pages layout
│   │   └── AdminLayout.jsx                └─ Admin pages layout
│   │
│   ├── hooks/                             # 🪝 Custom React Hooks
│   │   ├── useAuth.js                     ├─ Auth context hook
│   │   ├── useApi.js                      ├─ API calling hook
│   │   ├── useLocalStorage.js             ├─ LocalStorage hook
│   │   └── (more hooks)                   └─ ...
│   │
│   ├── context/                           # 🎯 React Context
│   │   ├── AuthContext.jsx                ├─ Authentication context
│   │   └── (more contexts)                └─ ...
│   │
│   ├── assets/                            # 🖼️ Static Assets
│   │   ├── images/                        ├─ Images
│   │   ├── icons/                         ├─ Icons
│   │   └── fonts/                         └─ Custom fonts
│   │
│   ├── Image/                             # 📸 Project Images
│   │   └── (project screenshots/images)
│   │
│   └── data/                              # 📊 Static Data (Deprecated)
│       └── dataNav.js                     └─ Navigation items (legacy)
│
├── public/                                # 📦 Public Assets
│   ├── manifest.json                      ├─ PWA manifest
│   ├── favicon.ico                        ├─ Favicon
│   ├── robots.txt                         ├─ Robots.txt for SEO
│   ├── apple-touch-icon.png               ├─ iOS app icon
│   └── screenshots/                       └─ PWA screenshots
│
└── dev-dist/                              # 🔨 PWA Build Output
    ├── sw.js                              ├─ Service worker
    ├── workbox-*.js                       ├─ Workbox runtime
    └── (generated PWA files)              └─ ...
```

---

## 🧩 Dokumentasi Komponen

### Pages (Halaman)

#### HomePage.jsx

**Fungsi**: Landing page aplikasi
**Features**:

- Banner carousel dengan auto-play
- Featured tickets section
- Jelajahi horizontal scroll
- Call-to-action buttons

#### JelajahiPage.jsx

**Fungsi**: Browse destinasi & kuliner
**Features**:

- Grid layout (responsive 1-4 kolom)
- Filter by kategori
- Real-time search
- Infinite scroll/pagination

#### DetailPage.jsx

**Fungsi**: Detail tiket/destinasi/jelajahi
**Features**:

- Image carousel
- Full description
- Facilities list
- Rating & reviews
- "Pesan Sekarang" button

#### CheckoutPage.jsx

**Fungsi**: Proses pemesanan
**Features**:

- Quantity input
- Real-time price calculation
- Order summary
- Lanjut pembayaran button

#### SuccessPage.jsx

**Fungsi**: Order success confirmation
**Features**:

- Order ID display
- QR code display/download
- Order details
- Guest claim form (untuk non-login)

#### Admin Pages

- **DashboardHome.jsx** - Analytics & charts
- **KelolaTiket.jsx** - CRUD tickets
- **KelolaDestinasi.jsx** - CRUD destinations
- **KelolaJelajahi.jsx** - CRUD jelajahi
- **KelolaUser.jsx** - User management
- **AdminScan.jsx** - QR scanner interface

### Components (Komponen Reusable)

#### User Components

- **Banner.jsx** - Carousel/slider
- **TicketCard.jsx** - Ticket display card
- **DestinationCard.jsx** - Destination card with rating
- **SkeletonCard.jsx** - Loading skeleton
- **BottomNav.jsx** - Mobile bottom navigation

#### Admin Components

- **AdminDashboard.jsx** - Layout wrapper
- **Sidebar.jsx** - Navigation sidebar
- **LoadingSpinner.jsx** - Loading indicator
- **DataTable.jsx** - Data table for CRUD

---

## 🛣️ Panduan Routing

File: `src/routes/AppRoutes.jsx`

```javascript
// Public Routes (tanpa auth)
/                          - HomePage
/about                     - AboutUsPage
/jelajahi                  - JelajahiPage
/detail/:id               - DetailPage
/checkout/:id             - CheckoutPage
/success                  - SuccessPage
/login                    - LoginPage
/register                 - RegisterPage
/forgot-password          - ForgotPasswordPage

// Protected Routes (perlu login user)
/profile                  - ProfilePage
/pesanan                  - PesananPage
/pesanan/:id              - OrderDetailPage

// Admin Routes (perlu login admin)
/admin                    - AdminDashboard
/admin/dashboard          - DashboardHome
/admin/tickets            - KelolaTiket
/admin/destinations       - KelolaDestinasi
/admin/jelajahi           - KelolaJelajahi
/admin/users              - KelolaUser
/admin/banners            - ManageBanner
/admin/scan               - AdminScan
```

---

## 🔌 API Services

### api.js (Base Config)

```javascript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// Token from localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### authApi.js

```javascript
export const authApi = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getCurrentUser: () => api.get("/auth/me"),
  forgotPassword: (email) => api.post("/auth/forgot-password", { email }),
  resetPassword: (data) => api.post("/auth/reset-password", data),
};
```

### ticketApi.js

```javascript
export const ticketApi = {
  getAll: () => api.get("/tickets"),
  getById: (id) => api.get(`/tickets/${id}`),
  create: (data) => api.post("/tickets", data),
  update: (id, data) => api.put(`/tickets/${id}`, data),
  delete: (id) => api.delete(`/tickets/${id}`),
};
```

### orderApi.js

```javascript
export const orderApi = {
  create: (data) => api.post("/orders", data),
  getMyOrders: () => api.get("/orders/me"),
  getById: (id) => api.get(`/orders/${id}`),
  getTicket: (orderId, claimToken) =>
    api.get(`/orders/${orderId}`, { params: { claimToken } }),
  claimGuestOrder: (orderId, data) => api.put(`/orders/${orderId}/claim`, data),
};
```

### paymentApi.js

```javascript
export const paymentApi = {
  createPayment: (orderId) => api.post("/payments/create", { orderId }),
  getStatus: (orderId) => api.get(`/payments/status/${orderId}`),
  syncStatus: (orderId) => api.post(`/payments/sync/${orderId}`),
  markPaidDev: (orderId) => api.post(`/payments/mark-paid-dev/${orderId}`),
};
```

---

## 🎨 Styling & Theme

### TailwindCSS Configuration

```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#008080", // Teal
        secondary: "#FF6B6B", // Red
      },
    },
  },
};
```

### Global Styles

```css
/* index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom classes */
.card {
  @apply bg-white rounded-lg shadow-md p-4;
}
.btn-primary {
  @apply px-4 py-2 bg-teal-600 text-white rounded;
}
```

---

## 📱 PWA & Offline

### PWA Configuration (`vite.config.js`)

```javascript
import { VitePWA } from "vite-plugin-pwa";

export default {
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "WisataKu",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      },
    }),
  ],
};
```

### Service Worker

Service worker secara otomatis:

- Cache assets (JS, CSS, images)
- Serve cached content saat offline
- Handle updates

---

## 💻 Development

### Dev Server

```bash
npm run dev
# Runs on http://localhost:5173 with HMR
```

### Linting

```bash
npm run lint
# Check code quality dengan ESLint
```

### Build

```bash
npm run build
# Production build di folder dist/
```

### Preview

```bash
npm run preview
# Preview production build locally
```

---

## 🐛 Troubleshooting

### API Connection Error

**Problem**: "Cannot connect to API"
**Solution**:

1. Pastikan backend sudah running di `http://localhost:5000`
2. Check `.env.local` - `VITE_API_URL` harus benar
3. Check CORS setting di backend

### Token Expired

**Problem**: "Unauthorized" error
**Solution**:

1. Clear localStorage: `localStorage.clear()`
2. Login ulang
3. Check JWT_SECRET di backend

### PWA Not Installing

**Problem**: "Add to home screen" tidak muncul
**Solution**:

1. Build production dulu: `npm run build`
2. Akses via `https://` (bukan `http://`)
3. Check manifest.json

### Image Not Loading

**Problem**: Gambar dari API tidak tampil
**Solution**:

1. Check format image di backend (webp, jpeg)
2. Verify image path/URL benar
3. Check CORS setting

---

## 📚 Resources

- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)
- [TailwindCSS Docs](https://tailwindcss.com/)
- [React Router Docs](https://reactrouter.com/)
- [Axios Docs](https://axios-http.com/)

---

**Last Updated**: 17 Juni 2026  
**Version**: 2.0.0
