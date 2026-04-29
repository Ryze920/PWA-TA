// src/Pages/PesananPage.jsx
import { useState } from "react";
import { Orders } from "../data/datahome";
import { FiBell, FiSearch, FiChevronRight } from "react-icons/fi";
import ResponsiveImage from "../components/services/ResponsiveImage";
const STATUS_STYLE = {
  active: "bg-green-100 text-green-700 border border-green-200",
  used: "bg-red-100 text-red-700 border border-red-200",
};
const PesananPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const statusKey = Orders.status?.toLowerCase() ?? "draft";
  const filtered = Orders.filter((o) =>
    o.id.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] font-[Plus_Jakarta_Sans] pb-28 md:pb-12 md:pl-[220px]">
      {/* HEADER */}
      <div
        className="bg-gradient-to-br from-[#008080] to-[#006666] pt-12 pb-24 px-5 relative overflow-hidden 
                   md:mx-6 md:mt-6 md:rounded-[24px] md:pt-8 md:pb-20 md:px-8 shadow-md"
      >
        {/* Dekorasi Background */}
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/[0.08] blur-[2px]" />
        <div className="absolute -bottom-8 left-6 w-24 h-24 rounded-full bg-white/[0.05] blur-[1px]" />

        {/* Top Row */}
        <div className="flex justify-between items-center relative z-10">
          <div>
            <p className="text-xs text-teal-100 font-semibold uppercase tracking-wider mb-1">
              Riwayat
            </p>
            <h1 className="text-2xl font-extrabold text-white drop-shadow-sm">
              Pesanan Kamu 🎟️
            </h1>
          </div>
          <button className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center relative transition-colors duration-200">
            <FiBell className="w-5 h-5 text-white" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-amber-400 rounded-full border-2 border-[#006666]" />
          </button>
        </div>

        {/* Search Bar */}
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
        <div className="flex justify-between items-end pt-1">
          <p className="text-xs font-bold text-white uppercase tracking-wider">
            Daftar Pesanan
          </p>
          <p className="text-xs font-medium text-white/85">
            {filtered.length} tiket
          </p>
        </div>

        {/* MOBILE: Vertical Stack */}
        <div className="flex flex-col gap-4 md:hidden">
          {filtered.map((order) => (
            <MobileTicketCard key={order.id} order={order} />
          ))}
        </div>

        {/* DESKTOP: Horizontal Row Cards */}
        <div className="hidden md:flex flex-col gap-4">
          {filtered.map((order) => (
            <DesktopTicketCard key={order.id} order={order} />
          ))}
        </div>

        {/* EMPTY STATE */}
        {filtered.length === 0 && (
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

/* ---- MOBILE CARD ---- */
const MobileTicketCard = ({ order }) => {
  const statusKey = order.status?.toLowerCase() ?? "draft";
  return (
    <div className="bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-md cursor-pointer active:scale-[0.98] transition-all duration-200">
      {/* Image Section */}
      <div className="relative h-[140px]">
        <ResponsiveImage
          imageSet={order.image}
          alt={order.image.alt}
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
              STATUS_STYLE[statusKey] ?? STATUS_STYLE.draft
            }`}
          >
            {order.status ?? "Draft"}
          </span>
        </div>
      </div>

      {/* Inclusions */}
      <div className="px-5 pt-4 pb-2 flex flex-wrap gap-2">
        {order.inclusions.map((item, i) => (
          <span
            key={i}
            className="text-[11px] font-semibold text-[#008080] bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-100"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Tear Line */}
      <div className="relative flex items-center h-6 mx-0">
        <div className="absolute -left-3 w-6 h-6 bg-[#f8fafc] rounded-full border-r border-gray-100 z-10" />
        <div className="absolute -right-3 w-6 h-6 bg-[#f8fafc] rounded-full border-l border-gray-100 z-10" />
        <div className="flex-1 border-t-2 border-dashed border-gray-100 mx-5" />
      </div>

      {/* Footer */}
      <div className="px-5 pb-4 pt-1 flex justify-between items-center">
        <div>
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
            No. Tiket
          </p>
          <p className="text-sm font-extrabold text-gray-800 tracking-wider">
            {order.id}
          </p>
        </div>
        <div className="w-9 h-9 rounded-xl bg-teal-50 hover:bg-teal-100 flex items-center justify-center transition-colors">
          <FiChevronRight className="text-[#008080] text-lg" />
        </div>
      </div>
    </div>
  );
};

/* ---- DESKTOP CARD ---- */
const DesktopTicketCard = ({ order }) => {
  const statusKey = order.status?.toLowerCase() ?? "draft";
  return (
    <div className="bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 flex cursor-pointer transition-all duration-300 group">
      {/* Image */}
      <div className="w-[180px] flex-shrink-0 relative overflow-hidden">
        <ResponsiveImage
          imageSet={order.image}
          alt={order.image.alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-xs font-bold text-white truncate drop-shadow-md">
            {order.name}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1">
        <div className="flex-1 px-5 py-4 flex flex-col justify-between">
          <div className="flex flex-wrap gap-2">
            {order.inclusions.map((item, i) => (
              <span
                key={i}
                className="text-xs font-semibold text-[#008080] bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-100"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-4">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
              No. Tiket
            </p>
            <p className="text-base font-extrabold text-gray-800 tracking-wider">
              {order.id}
            </p>
          </div>
        </div>

        {/* Vertical Tear */}
        <div className="relative w-px border-l-2 border-dashed border-gray-100 my-4 mx-0 flex-shrink-0">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#f8fafc] rounded-full border-b border-gray-100" />
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#f8fafc] rounded-full border-t border-gray-100" />
        </div>

        {/* Right Side */}
        <div className="w-[140px] flex-shrink-0 px-5 py-4 flex flex-col justify-between items-end bg-gray-50/50">
          <span
            className={`text-[11px] font-bold px-3 py-1.5 rounded-lg text-center w-full ${STATUS_STYLE[statusKey] ?? STATUS_STYLE.draft}`}
          >
            {order.status ?? "Draft"}
          </span>
          <div className="w-10 h-10 rounded-xl bg-teal-50 group-hover:bg-teal-100 flex items-center justify-center transition-colors">
            <FiChevronRight className="text-[#008080] text-xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PesananPage;
