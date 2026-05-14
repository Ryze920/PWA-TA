import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const AdminDashboard = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation(); // Untuk mendeteksi kita sedang di URL mana

  // Daftar Menu (Path disesuaikan dengan Route nanti)
  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: "📊" },
    { name: "Scan Tiket", path: "/admin/scan", icon: "📷" },
    { name: "Kelola Tiket", path: "/admin/tiket", icon: "🎟️" },
    { name: "Kelola Destinasi", path: "/admin/destinasi", icon: "🏪" },
    { name: "Kelola Jelajahi", path: "/admin/jelajahi", icon: "📢" },
    { name: "Banner", path: "/admin/banner", icon: "🖼️" },
  ];

  // Mencari nama menu yang aktif untuk Header
  const activeMenuName =
    menuItems.find((m) => m.path === location.pathname)?.name || "Menu";

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Overlay Mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 bg-gray-900 text-white w-64 transform transition-transform duration-300 ease-in-out z-30 md:relative md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-center h-16 border-b border-gray-700">
          <h1 className="text-xl font-bold tracking-widest text-blue-400 uppercase">
            Admin Panel
          </h1>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)} // Tutup sidebar di HP saat diklik
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
          <button className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition-colors">
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between h-16 bg-white shadow-sm px-4 md:px-8 z-10">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden text-gray-600 hover:text-gray-900 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <div className="text-xl font-semibold text-gray-800">
            {activeMenuName}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-600">
              Admin Ganteng
            </span>
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
              A
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-4 md:p-8">
          {/* Ini adalah tempat komponen halaman akan dimunculkan */}
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
