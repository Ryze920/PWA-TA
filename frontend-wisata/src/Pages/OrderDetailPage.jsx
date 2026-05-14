// src/Pages/OrderDetailPage.jsx
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FiArrowLeft, FiMapPin } from "react-icons/fi";
import ResponsiveImage from "../components/services/ResponsiveImage";
import QRCodeTicket from "../components/services/QRCodeTicket";
import LoadingScreen from "../components/services/LoadingScreen";

const STATUS_STYLE = {
  active: "bg-emerald-50 text-emerald-700",
  aktif: "bg-emerald-50 text-emerald-700",
  draft: "bg-amber-50 text-amber-800",
  selesai: "bg-gray-100 text-gray-500",
};

// Format "2026-11-30" → "30 Nov 2026"
const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const OrderDetailPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const order = state?.order;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <LoadingScreen text="Memuat detail pesanan..." />;
  if (!order)
    return (
      <div className="min-h-screen bg-[#f6f7f9] flex items-center justify-center">
        <p className="text-gray-400 font-semibold">Data tidak ditemukan</p>
      </div>
    );

  const statusKey = order.status?.toLowerCase() ?? "draft";
  const statusText = order.status ?? "Draft";

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-10 md:pl-[220px] ">
      {/* HERO */}
      <div className="relative h-[220px] md:h-[200px] overflow-hidden bg-gray-700/50 ">
        <ResponsiveImage
          imageSet={order.image}
          alt={order.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/10 to-transparent" />

        {/* back */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-12 left-4 md:top-3 z-10 w-9 h-9 rounded-[12px]
                     bg-black/30 backdrop-blur-md border border-white/15
                     flex items-center justify-center"
        >
          <FiArrowLeft className="text-white text-base" />
        </button>

        {/* status badge */}
        <div className="absolute top-12 right-4 md:top-3 z-10">
          <span
            className={`text-[9px] font-extrabold px-2.5 py-1.5 rounded-[8px]
                           ${STATUS_STYLE[statusKey] ?? STATUS_STYLE.draft}`}
          >
            ● {statusText}
          </span>
        </div>

        {/* title + location */}
        <div
          className="absolute bottom-0 left-0 right-0 px-5 pb-4 z-10
                        md:flex md:items-end md:justify-between md:px-6 md:pb-3"
        >
          <div>
            <h1 className="text-[18px] font-extrabold text-white leading-tight">
              {order.title}
            </h1>
            <div className="flex items-center gap-1 mt-1 mb-3">
              <FiMapPin className="text-white/65 text-[10px]" />
              <span className="text-[11px]  text-white/65 font-semibold">
                {order.location}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-4 -mt-4 relative z-10 space-y-3 max-w-2xl md:mx-auto md:px-6 md:mt-3">
        {/* Visit info — ticket notch */}
        <div className="bg-white rounded-[20px] border border-black/[0.07] overflow-hidden relative">
          {/* notch circles */}
          <div className="absolute top-1/2 -left-[7px] w-[14px] h-[14px] bg-[#f6f7f9] rounded-full -translate-y-1/2 z-10" />
          <div className="absolute top-1/2 -right-[7px] w-[14px] h-[14px] bg-[#f6f7f9] rounded-full -translate-y-1/2 z-10" />

          {/* top: visit info */}
          <div className="grid grid-cols-3 md:grid-cols-4 px-4 pt-3.5 pb-3 gap-3">
            {[
              { label: "Tanggal", val: formatDate(order.visitDate) },
              { label: "Jam", val: `${order.visitTime} WIB` },
              { label: "Qty", val: `×${order.qty} Tiket`, teal: true },
              {
                label: "No. Pesanan",
                val: order.id,
                hidden: "md:block hidden",
              },
            ].map((item, i) => (
              <div key={i} className={item.hidden ?? ""}>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
                  {item.label}
                </p>
                <p
                  className={`text-[13px] font-extrabold mt-0.5
                               ${item.teal ? "text-[#008080]" : "text-gray-900"}`}
                >
                  {item.val}
                </p>
              </div>
            ))}
          </div>

          {/* dashed tear line */}
          <div className="relative flex items-center h-5 px-3">
            <div className="flex-1 border-t border-dashed border-gray-200" />
          </div>

          {/* bottom: order id + total */}
          <div className="flex justify-between items-center px-4 pb-3.5 pt-2">
            <div className="md:hidden">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
                No. Pesanan
              </p>
              <p className="text-[13px] font-extrabold text-gray-900 tracking-wider mt-0.5">
                {order.id}
              </p>
            </div>
            <div className="hidden md:block" /> {/* spacer desktop */}
            <div className="text-right">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
                Total Pembayaran
              </p>
              <p className="text-[15px] font-extrabold text-[#008080] mt-0.5">
                Rp {order.total?.toLocaleString("id-ID")}
              </p>
            </div>
          </div>
        </div>

        {/* Inclusions */}
        {order.inclusions?.length > 0 && (
          <div className="bg-white rounded-[18px] border border-black/[0.07] p-4">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide mb-2.5">
              Termasuk dalam paket
            </p>
            <div className="flex flex-wrap gap-2">
              {order.inclusions.map((item, i) => (
                <span
                  key={i}
                  className="text-[10px] font-bold text-[#008080] bg-[#e0f2f1] px-3 py-1.5 rounded-[9px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* QR Code */}
        <div
          className="bg-white rounded-[20px] border border-black/[0.07] p-4
                        flex flex-col items-center gap-3
                        md:flex-row md:items-center md:justify-between md:px-6 md:py-4"
        >
          {/* label side */}
          <div className="text-center md:text-left">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide mb-1">
              E-Ticket QR
            </p>
            <p className="text-[12px] font-semibold text-gray-600">
              Tunjukkan QR ini di pintu masuk
            </p>
            <p className="text-[10px] text-gray-400 mt-1">
              {order.id} · Valid {formatDate(order.visitDate)}
            </p>
          </div>

          {/* QR component */}
          <div className="p-3 bg-[#f6f7f9] rounded-[14px] border border-dashed border-gray-200 flex-shrink-0">
            <QRCodeTicket order={order} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
