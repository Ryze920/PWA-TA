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
import AboutUsPage from "../Pages/AboutUsPage";
import CopyrightFooter from "../components/User/CopyrightFooter";
import ContactUsPage from "../Pages/ContactUsPage";
import ProduklayananPage from "../Pages/Produklayananpage";

// -- AUTH USER --
import { getCurrentUser, getAdmin } from "../utils/auth";
import LoginPage from "../Pages/LoginPage";
import RegisterPage from "../Pages/RegisterPage";
import ForgotPasswordPage from "../Pages/ForgotPasswordPage";
// --- Checkout & Success (setelah booking) ---
import CheckoutPage from "../Pages/CheckoutPage";
import SuccessPage from "../Pages/SuccessPage";
import OrderDetailPage from "../Pages/OrderDetailPage";

// --- ADMIN ---
// import AdminLoginPage from "../Pages/admin/AdminLoginPage";
import AdminDashboard from "../components/Admin/AdminDashboard";
import AdminScan from "../components/Admin/AdminScan";
import DashboardHome from "../components/Admin/DashboardHome";
import KelolaTiket from "../components/Admin/KelolaTiket";
import KelolaDestinasi from "../components/Admin/KelolaDestinasi";
import Banner from "../components/Admin/Banner";
import KelolaJelajahi from "../components/Admin/KelolaJelajahi";
import KelolaUser from "../components/Admin/KelolaUser";

// ==========================================
// 1. LAYOUT PUBLIK (Khusus User)
// ==========================================
const PublicLayout = () => {
  const location = useLocation();

  // Daftar path yang menyembunyikan BottomNav
  const hideNavPaths = ["/checkout", "/success"];
  const isDetailPage = location.pathname.startsWith("/detail/");
  const shouldHideNav =
    hideNavPaths.includes(location.pathname) || isDetailPage;
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans relative">
      {/* AREA KONTEN: Hapus 'container mx-auto' agar header lengkung tetap full-screen */}
      <div className="pb-4">
        <Outlet />
      </div>
      <div className={shouldHideNav ? "" : "pb-20"}>
        <CopyrightFooter />
      </div>
      {/* NAVBAR BAWAH: Otomatis muncul di semua halaman public */}
      {!shouldHideNav && <BottomNav />}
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
  const location = useLocation();

  if (!admin) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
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
// 4. PUBLIC ROUTE (Khusus User)
// ==========================================
const PublicRoute = ({ children }) => {
  const admin = getAdmin();

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  return children;
};

// ==========================================
// ROUTES UTAMA
// ==========================================
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      {/* ================= PUBLIC ================= */}

      <Route
        element={
          <PublicRoute>
            <PublicLayout />{" "}
          </PublicRoute>
        }
      >
        <Route path="/" element={<HomePage />} />
        <Route path="/jelajahi" element={<JelajahiPage />} />
        <Route path="/detail/:type/:id" element={<DetailPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/order-detail" element={<OrderDetailPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/order-detail/:id" element={<OrderDetailPage />} />
        {/* <Route path="/about" element={<AboutUsPage />} /> */}
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/about-kahyangan" element={<ProduklayananPage />} />

        {/* Protected Routes */}
        <Route
          path="/profile"
          element={
            <UserRoute>
              <ProfilePage />
            </UserRoute>
          }
        />

        <Route
          path="/pesanan"
          element={
            <UserRoute>
              <PesananPage />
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
      <Route
        path="/admin/users"
        element={
          <AdminRoute activeMenu="users">
            <KelolaUser />
          </AdminRoute>
        }
      />

      {/* ================= FALLBACK ================= */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
