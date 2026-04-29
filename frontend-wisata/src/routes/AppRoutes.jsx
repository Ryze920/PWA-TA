// src/routes/AppRoutes.jsx
import { Routes, Route, Outlet, Navigate } from "react-router-dom";

// --- KOMPONEN TAMBAHAN ---
import BottomNav from "../components/User/BottomNav"; // Pastikan import BottomNav di sini!

// --- PUBLIC ---
import HomePage from "../Pages/HomePage";
import PesananPage from "../Pages/PesananPage";
import JelajahiPage from "../Pages/JelajahiPage";
import DetailPage from "../Pages/DetailPage";
import ProfilePage from "../Pages/ProfilePage";

// --- ADMIN ---
import AdminDashboard from "../components/Admin/AdminDashboard";
import AdminScan from "../components/AdminScan";
import DashboardHome from "../components/Admin/DashboardHome";
import KelolaTiket from "../components/Admin/KelolaTiket";
import LapakIklan from "../components/Admin/LapakIklan";
import Iklan from "../components/Admin/Iklan";
import Banner from "../components/Admin/Banner";

// ==========================================
// 1. LAYOUT PUBLIK (Khusus User)
// ==========================================
const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans relative">
      {/* AREA KONTEN: Hapus 'container mx-auto' agar header lengkung tetap full-screen */}
      <div className="pb-4">
        <Outlet />
      </div>

      {/* NAVBAR BAWAH: Otomatis muncul di semua halaman public */}
      <BottomNav />
    </div>
  );
};

// ==========================================
// 2. PROTECTED ROUTE (Khusus Admin)
// ==========================================
const ProtectedRoute = ({ children }) => {
  // 🔥 nanti ganti pakai auth real (localStorage / context / redux)
  const isLoggedIn = true; // Hanya admin yang butuh login

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// ==========================================
// 3. ADMIN WRAPPER
// ==========================================
const AdminRoute = ({ children, activeMenu }) => {
  return (
    <ProtectedRoute>
      <AdminDashboard activeMenu={activeMenu}>{children}</AdminDashboard>
    </ProtectedRoute>
  );
};

// ==========================================
// 4. ROUTES UTAMA
// ==========================================
const AppRoutes = () => {
  return (
    <Routes>
      {/* ================= PUBLIC ================= */}
      {/* Pengunjung biasa bisa akses tanpa login */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/pesanan" element={<PesananPage />} />
        <Route path="/jelajahi" element={<JelajahiPage />} />
        <Route path="/detail/:type/:id" element={<DetailPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      {/* ================= ADMIN ================= */}
      {/* Harus melewati pengecekan login (ProtectedRoute) */}
      <Route
        path="/admin"
        element={
          <AdminRoute activeMenu="dashboard">
            <DashboardHome />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/scan"
        element={
          <AdminRoute activeMenu="scan">
            <AdminScan />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/tiket"
        element={
          <AdminRoute activeMenu="tiket">
            <KelolaTiket />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/lapak"
        element={
          <AdminRoute activeMenu="lapak">
            <LapakIklan />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/iklan"
        element={
          <AdminRoute activeMenu="iklan">
            <Iklan />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/banner"
        element={
          <AdminRoute activeMenu="banner">
            <Banner />
          </AdminRoute>
        }
      />

      {/* ================= FALLBACK ================= */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
