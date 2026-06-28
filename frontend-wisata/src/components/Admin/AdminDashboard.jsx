// src/components/Admin/AdminDashboard.jsx

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiGrid,
  FiCamera,
  FiTag,
  FiMap,
  FiCompass,
  FiImage,
  FiUsers,
  FiLogOut,
  FiMenu,
  FiX,
  FiChevronRight,
  FiBell,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { logoutAdmin } from "../../utils/auth";

const menuItems = [
  { name: "Dashboard", path: "/admin", icon: FiGrid },
  { name: "Scan Tiket", path: "/admin/scan", icon: FiCamera },
  { name: "Kelola Tiket", path: "/admin/tiket", icon: FiTag },
  { name: "Kelola Destinasi", path: "/admin/destinasi", icon: FiMap },
  { name: "Kelola Jelajahi", path: "/admin/jelajahi", icon: FiCompass },
  { name: "Kelola Banner", path: "/admin/banner", icon: FiImage },
  { name: "Kelola User", path: "/admin/users", icon: FiUsers },
];

const AdminDashboard = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const activeMenu = menuItems.find((m) => m.path === location.pathname);
  const activeMenuName = activeMenu?.name || "Menu";

  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <div
      className="flex h-screen bg-[#f4f6f9] overflow-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .sidebar-link {
          transition: all 0.18s ease;
        }
        .sidebar-link:hover {
          background: rgba(0,130,130,0.08);
          color: #008282;
          transform: translateX(3px);
        }
        .sidebar-link.active {
          background: linear-gradient(90deg, rgba(0,130,130,0.15) 0%, rgba(0,130,130,0.05) 100%);
          color: #008282;
          border-right: 3px solid #008282;
        }
        .logout-btn {
          transition: all 0.18s ease;
        }
        .logout-btn:hover {
          background: rgba(239,68,68,0.1);
          color: #ef4444;
        }
        .menu-toggle {
          transition: all 0.18s ease;
        }
        .menu-toggle:active {
          transform: scale(0.9);
        }
      `}</style>

      {/* ── Mobile Overlay ── */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* ── SIDEBAR ── */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-30 w-[220px] bg-white flex flex-col
          border-r border-gray-100 shadow-xl shadow-gray-200/50
          transform transition-transform duration-300 ease-in-out
          md:relative md:translate-x-0 md:shadow-none
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "linear-gradient(135deg,#004f4f,#008282)" }}
            >
              <FiCompass size={15} color="#fff" />
            </div>
            <div>
              <p className="text-[13px] font-extrabold text-gray-800 leading-tight">
                Wisataku
              </p>
              <p className="text-[10px] text-gray-400 font-medium leading-tight">
                Admin Panel
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden w-7 h-7 flex items-center justify-center rounded-lg bg-gray-50 text-gray-400 menu-toggle"
          >
            <FiX size={15} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">
            Menu Utama
          </p>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`sidebar-link flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm ${
                  isActive ? "active text-[#008282]" : "text-gray-500"
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive
                      ? "bg-[#e6f7f7] text-[#008282]"
                      : "bg-gray-50 text-gray-400"
                  }`}
                >
                  <Icon size={15} />
                </span>
                <span className="flex-1">{item.name}</span>
                {isActive && (
                  <FiChevronRight size={13} className="opacity-60" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 pb-5 pt-2 border-t border-gray-100 shrink-0">
          <button
            onClick={handleLogout}
            className="logout-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-red-50 transition"
          >
            <span className="w-8 h-8 rounded-lg bg-red-50 text-red-400 flex items-center justify-center shrink-0">
              <FiLogOut size={15} />
            </span>
            Logout
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-100 px-4 md:px-6 flex items-center justify-between shrink-0 z-10">
          {/* Left — hamburger + title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden menu-toggle w-9 h-9 flex items-center justify-center rounded-xl bg-gray-50 text-gray-500 border border-gray-100"
            >
              <FiMenu size={17} />
            </button>

            <div>
              <p className="text-[10px] text-gray-400 font-medium hidden md:block">
                Selamat datang 👋
              </p>
              <h1 className="text-[15px] font-extrabold text-gray-800 leading-tight">
                {activeMenuName}
              </h1>
            </div>
          </div>

          {/* Right — notif + avatar */}
          <div className="flex items-center">
            {/* Admin info */}
            <div className="flex items-center gap-2.5 pl-2.5 border-l border-gray-100">
              <div className="hidden sm:block text-right">
                <p className="text-[12px] font-bold text-gray-700 leading-tight">
                  Admin
                </p>
                <p className="text-[10px] text-gray-400 leading-tight">
                  Wisataku
                </p>
              </div>
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-extrabold shrink-0"
                style={{
                  background: "linear-gradient(135deg,#004f4f,#008282)",
                }}
              >
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
