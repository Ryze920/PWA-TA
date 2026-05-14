// src/routes/AppRoutes.jsx
import { Routes, Route, Outlet, Navigate, useLocation } from "react-router-dom";

// --- KOMPONEN TAMBAHAN ---
import BottomNav from "../components/User/BottomNav"; // Pastikan import BottomNav di sini!

// --- PUBLIC USER ---
import HomePage from "../Pages/HomePage";
import PesananPage from "../Pages/PesananPage";
import JelajahiPage from "../Pages/JelajahiPage";
import DetailPage from "../Pages/DetailPage";
import ProfilePage from "../Pages/ProfilePage";

// -- AUTH USER --
import { getCurrentUser, getAdmin } from "../utils/auth";
import LoginPage from "../Pages/LoginPage";
import RegisterPage from "../Pages/RegisterPage";
// --- Checkout & Success (setelah booking) ---
import CheckoutPage from "../Pages/CheckoutPage";
import SuccessPage from "../Pages/SuccessPage";
import OrderDetailPage from "../Pages/OrderDetailPage";
// --- ADMIN ---
import AdminLoginPage from "../Pages/admin/AdminLoginPage";
import AdminDashboard from "../components/Admin/AdminDashboard";
import AdminScan from "../components/AdminScan";
import DashboardHome from "../components/Admin/DashboardHome";
import KelolaTiket from "../components/Admin/KelolaTiket";
import KelolaDestinasi from "../components/Admin/KelolaDestinasi";
import Banner from "../components/Admin/Banner";
import KelolaJelajahi from "../components/Admin/KelolaJelajahi";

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

//  ========================================
//     Auto Login Jika Profile Terdeteksi
//  ========================================
const UserRoute = ({ children }) => {
  const user = getCurrentUser();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
};

// ==========================================
// 2. PROTECTED ROUTE (Khusus Admin)
// ==========================================
const ProtectedRoute = ({ children }) => {
  const admin = getAdmin();

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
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
      <Route path="/login" element={<LoginPage />} />

      {/* ================= PUBLIC ================= */}
      {/* Pengunjung biasa bisa akses tanpa login */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/pesanan" element={<PesananPage />} />
        <Route path="/jelajahi" element={<JelajahiPage />} />
        <Route path="/detail/:type/:id" element={<DetailPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/order-detail" element={<OrderDetailPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* LOGIN ADMIN */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Protected Routes */}
        <Route
          path="/profile"
          element={
            <UserRoute>
              <ProfilePage />
            </UserRoute>
          }
        />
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
        path="/admin/banner"
        element={
          <AdminRoute activeMenu="banner">
            <Banner />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/destinasi"
        element={
          <AdminRoute activeMenu="destinasi">
            <KelolaDestinasi />
          </AdminRoute>
        }
      />

      <Route
        path="/admin/jelajahi"
        element={
          <AdminRoute activeMenu="jelajahi">
            <KelolaJelajahi />
          </AdminRoute>
        }
      />

      {/* ================= FALLBACK ================= */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
