// src/Pages/PesananPage.jsx
import { useState, useEffect } from "react";
import {
  FiBell,
  FiSearch,
  FiChevronRight,
  FiWifi,
  FiWifiOff,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { HiOutlineTicket } from "react-icons/hi";
import ResponsiveImage from "../components/services/ResponsiveImage";
import SkeletonCard from "../components/services/SkeletonCard";

import { orderApi } from "../services/orderApi";

const STATUS_STYLE = {
  pending: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  paid: "bg-green-100 text-green-700 border border-green-200",
  used: "bg-red-100 text-red-700 border border-red-200",
  cancelled: "bg-gray-100 text-gray-700 border border-gray-200",
};

const PesananPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [offline, setOffline] = useState(!navigator.onLine);
  const [isFromCache, setIsFromCache] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleOnline = () => setOffline(false);
    const handleOffline = () => setOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await orderApi.getMyOrders();

        setOrders(data);
        setIsFromCache(false);
      } catch (error) {
        console.error("Gagal mengambil riwayat pesanan:", error);

        // Check if we have cached data
        const cachedOrders = await orderApi.getCachedOrders();
        if (cachedOrders && cachedOrders.length > 0) {
          setOrders(cachedOrders);
          setIsFromCache(true);
          setError("offline");
        } else {
          setError("error");
          console.error(
            "Error details:",
            error.response?.data?.message || error.message,
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
  }, []);

  const filtered = orders.filter((order) =>
    `${order.id} ${order.title} ${order.location}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );

  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#f8fafc] font-[Plus_Jakarta_Sans] pb-28 md:pb-12 md:pl-[220px]">
      {/* OFFLINE BANNER */}
      {offline || isFromCache ? (
        <div className="sticky top-0 z-50 bg-amber-50 border-b border-amber-200 px-4 py-3 flex items-center gap-3 md:px-6">
          <FiWifiOff className="text-amber-600 text-lg flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-amber-900">Mode Offline</p>
            <p className="text-xs text-amber-700 mt-0.5">
              {isFromCache
                ? "Menampilkan data yang disimpan sebelumnya"
                : "Perangkat offline - data mungkin tidak terbaru"}
            </p>
          </div>
        </div>
      ) : null}

      {/* HEADER */}
      <div
        className="bg-gradient-to-br from-[#008080] to-[#006666] pt-12 pb-24 px-5 relative overflow-hidden 
                   md:mx-6 md:mt-6 md:rounded-[24px] md:pt-8 md:pb-20 md:px-8 shadow-md"
      >
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/[0.08] blur-[2px]" />
        <div className="absolute -bottom-8 left-6 w-24 h-24 rounded-full bg-white/[0.05] blur-[1px]" />

        <div className="flex justify-between items-center relative z-10">
          <div>
            <p className="text-xs text-teal-100 font-semibold uppercase tracking-wider mb-1">
              Riwayat
            </p>
            <h1 className="text-2xl font-extrabold text-white drop-shadow-sm flex items-center gap-2 leading-none">
              <span>Pesanan Kamu</span>
              <HiOutlineTicket className="text-2xl text-white translate-y-[1px]" />
            </h1>
          </div>

          <button
            onClick={() => navigate("/about")}
            className="w-10 h-10 rounded-[13px] bg-white/14 hover:bg-white/22 active:scale-95 border border-white/25 flex items-center justify-center relative transition-all"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="4" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
            <span className="absolute top-[7px] right-[7px] w-[7px] h-[7px] bg-yellow-400 rounded-full border-[1.5px] border-[#008282]" />
          </button>
        </div>

        <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 mt-6 relative z-10 shadow-sm focus-within:ring-2 focus-within:ring-amber-400 transition-all duration-200">
          <FiSearch className="text-gray-400 text-lg flex-shrink-0" />
          <input
            type="text"
            placeholder="Cari pesanan kamu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent outline-none text-sm text-gray-700 font-medium placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-4 -mt-12 relative z-10 space-y-4 max-w-3xl md:mx-auto md:px-6 md:mt-4">
        {/* ERROR STATE */}
        {error === "error" && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-[20px] px-5 py-5 text-center">
            <p className="text-sm font-semibold text-red-700">
              Gagal mengambil riwayat pesanan
            </p>
            <p className="text-xs text-red-600 mt-1">
              Silakan periksa koneksi internet atau login ulang
            </p>
          </div>
        )}

        <div className="flex justify-between items-end pt-1">
          <p className="text-xs font-bold text-white uppercase tracking-wider">
            Daftar Pesanan {isFromCache && "(Offline)"}
          </p>
          <p className="text-xs font-medium text-white/85">
            {filtered.length} tiket
          </p>
        </div>

        <div className="flex flex-col gap-4 md:hidden">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : filtered.map((order) => (
                <MobileTicketCard key={order.id} order={order} />
              ))}
        </div>

        <div className="hidden md:flex flex-col gap-4">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : filtered.map((order) => (
                <MobileTicketCard key={order.id} order={order} />
              ))}
        </div>

        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white rounded-[24px] border border-dashed border-gray-300 mt-4">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">🎟️</span>
            </div>
            <p className="text-base font-bold text-gray-700">
              Pesanan tidak ditemukan
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Coba gunakan kata kunci pencarian yang lain.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const MobileTicketCard = ({ order }) => {
  const navigate = useNavigate();

  const statusKey = order.status?.toLowerCase() || "pending";
  const inclusions = order.inclusions || [];
  const type = order.refType || order.type || "ticket";

  return (
    <div
      onClick={() => navigate(`/order-detail/${order.id}`)}
      className="bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-md cursor-pointer active:scale-[0.98] transition-all duration-200"
    >
      <div className="relative h-[140px]">
        <ResponsiveImage
          imageSet={order.image}
          alt={order.image?.alt || order.title}
          className="w-full h-full object-center object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end">
          <h3 className="text-sm font-bold text-white truncate drop-shadow-md">
            {order.title}
          </h3>
        </div>

        <div className="absolute top-3 right-3">
          <span
            className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${
              STATUS_STYLE[statusKey] ?? STATUS_STYLE.pending
            }`}
          >
            {order.status ?? "PENDING"}
          </span>
        </div>

        <div className="absolute bottom-3 right-3">
          <span className="text-[10px] px-2 py-1 bg-black/50 text-white rounded">
            {type}
          </span>
        </div>
      </div>

      <div className="px-5 pt-4 pb-2 flex flex-wrap gap-2">
        {inclusions.map((item, i) => (
          <span
            key={i}
            className="text-[11px] font-semibold text-[#008080] bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-100"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="relative flex items-center h-6 mx-0">
        <div className="absolute -left-3 w-6 h-6 bg-[#f8fafc] rounded-full border-r border-gray-100 z-10" />
        <div className="absolute -right-3 w-6 h-6 bg-[#f8fafc] rounded-full border-l border-gray-100 z-10" />
        <div className="flex-1 border-t-2 border-dashed border-gray-100 mx-5" />
      </div>

      <div className="px-5 pb-4 pt-1 flex justify-between items-center">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
            No. Tiket
          </p>

          <p className="text-xs font-extrabold text-gray-800 tracking-wider break-all">
            {order.id}
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/order-detail/${order.id}`);
          }}
          className="w-9 h-9 rounded-xl bg-teal-50 hover:bg-teal-100 flex items-center justify-center transition-colors flex-shrink-0"
        >
          <FiChevronRight className="text-[#008080] text-lg" />
        </button>
      </div>
    </div>
  );
};

export default PesananPage;
