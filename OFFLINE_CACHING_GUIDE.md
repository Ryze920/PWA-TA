# Offline Data Caching Implementation

## Overview

Aplikasi PWA Wisataku sekarang memiliki sistem caching offline yang komprehensif untuk memastikan data riwayat pesanan dan jelajahi tetap dapat diakses saat offline.

## Komponen yang Ditambahkan

### 1. **cacheService.js**

- Mengelola IndexedDB untuk menyimpan data pesanan dan jelajahi
- Menyediakan fungsi `saveToCache()`, `getFromCache()`, dll
- Mendukung penyimpanan data dalam 3 stores: ORDERS, JELAJAHI, DESTINATIONS

### 2. **offlineService.js**

- Detect status online/offline perangkat
- Hook `useOfflineStatus()` untuk React components
- Event listeners untuk perubahan status koneksi

### 3. **service-worker.ts**

- Advanced service worker dengan Workbox runtime caching
- Strategi caching berbeda untuk berbagai tipe konten:
  - **Orders API**: Network-first (coba online dulu, fallback ke cache)
  - **Jelajahi API**: Cache-first (gunakan cache dulu, perbarui di background)
  - **Destinations API**: Cache-first
  - **Images**: Cache-first (30 hari expiration)
  - **Static Assets**: Cache-first (CSS, JS)

### 4. **API Interceptors (api.js)**

- Response interceptor: Otomatis cache data API yang berhasil
- Error interceptor: Fallback ke cache saat offline/timeout
- Timeout 10 detik untuk network requests

### 5. **Pages Updates**

#### PesananPage.jsx

- Display offline banner ketika mode offline
- Tampilkan "(Offline)" label saat data dari cache
- Show error state dengan helpful messages
- Auto fallback ke cached orders jika API gagal

#### JelajahiPage.jsx

- Similar offline handling dengan PesananPage
- Display status indicator untuk cached data
- Show "No data" state dengan refresh instructions

### 6. **API Services Updates**

#### orderApi.js

- `getCachedOrders()`: Ambil orders dari IndexedDB cache

#### jelajahiApi.js

- `getCachedPlaces()`: Ambil jelajahi data dari cache

## Cara Kerja

### Online Mode

1. User membuka PesananPage atau JelajahiPage
2. App fetch data dari API (network)
3. Data otomatis di-cache ke IndexedDB
4. Data ditampilkan kepada user

### Offline Mode

1. User offline saat membuka page
2. API request gagal (network timeout atau no connection)
3. System fallback ke cached data dari IndexedDB
4. Offline banner ditampilkan dengan label "(Offline)"
5. User masih bisa melihat data riwayat pesanan atau jelajahi

### Cache Strategy

- **Pesanan (Orders)**: 24 jam cache duration, max 50 entries
- **Jelajahi**: 7 hari cache duration, max 100 entries
- **Images**: 30 hari cache duration, max 200 entries
- **Static Assets**: 30 hari cache duration

## Testing Offline Functionality

### Browser DevTools (Chrome/Firefox)

1. Buka DevTools (F12)
2. Tab "Network" → throttling → "Offline"
3. Atau Tab "Application" → Service Workers → Offline checkbox
4. Navigate ke PesananPage atau JelajahiPage
5. Data harus tetap tampil dari cache

### Progressive Approach

1. **First Visit (Online)**: Data di-cache automatically
2. **Go Offline**: Buka same page → Data dari cache
3. **Go Online**: Auto update jika ada perubahan

## Expiration & Cleanup

- Workbox automatically menghapus old cache entries
- Max storage: ~50-100 pesanan, ~100 jelajahi, ~200 images
- Manual cache clear: `await clearCache(STORES.ORDERS)`

## Configuration Files Updated

### vite.config.js

- Added `runtimeCaching` rules untuk Workbox
- Configured cache strategies untuk API endpoints

### src/App.jsx

- Initialize IndexedDB di app startup
- Error handling untuk DB initialization

### src/services/api.js

- Response interceptor untuk automatic caching
- Error interceptor untuk cache fallback

## Dependencies

- `workbox-*` packages (sudah included via vite-plugin-pwa)
- IndexedDB (built-in browser API)
- Service Workers (PWA standard)

## Known Limitations

1. **Authentication**: Cached orders menggunakan data terakhir yang berhasil di-fetch
2. **Real-time Updates**: Offline mode tidak sync real-time changes dari server
3. **Storage Limit**: IndexedDB storage terbatas (~50MB per origin)
4. **New Orders**: Order yang dibuat offline tidak bisa disimpan (requires network)

## Future Improvements

1. IndexedDB sync ketika back online
2. Offline order creation dengan sync queue
3. Better conflict resolution untuk concurrent updates
4. Custom cache expiration per endpoint
5. Analytics untuk offline usage patterns

## Monitoring

Check browser console untuk log messages:

```
- "Returning cached data for: /api/orders/me"
- "IndexedDB initialized successfully"
- "Cache save error:" (jika gagal cache)
- "Using cached jelajahi data"
```

## Troubleshooting

### Data tidak muncul saat offline

1. Check apakah data sudah pernah di-cache (online visit dulu)
2. Check IndexedDB di DevTools → Application → Storage
3. Check network tab untuk failed requests

### Cache tidak ter-update

1. Service worker mungkin perlu refresh (hard refresh: Ctrl+Shift+R)
2. Clear cache: DevTools → Application → Clear site data
3. Unregister service worker dan refresh

### IndexedDB error

1. Check browser privacy settings
2. Ensure site is not in private/incognito mode
3. Check available storage quota
