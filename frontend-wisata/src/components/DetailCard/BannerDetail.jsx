// src/Pages/BannerDetail.jsx
import {
  FiArrowLeft,
  FiMapPin,
  FiClock,
  FiCalendar,
  FiTag,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import ResponsiveImage from "../../components/services/ResponsiveImage";

const BannerDetail = ({ data }) => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-white font-[Plus_Jakarta_Sans] pb-32 md:pl-60"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* ─── HERO ─── */}
      <div className="relative h-[340px] md:h-[420px] overflow-hidden bg-[#003d3d]">
        <ResponsiveImage
          imageSet={data.image}
          alt={data.title}
          className="w-full h-full object-cover opacity-60"
        />

        {/* dark-to-transparent scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        {/* back button */}
        <button
          onClick={() => navigate(-1)}
          aria-label="Kembali"
          className="absolute top-12 left-4 md:top-6 z-20 w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center active:scale-95 transition-transform"
        >
          <FiArrowLeft className="text-white text-[18px]" />
        </button>

        {/* badge + title + location */}
        <div className="absolute bottom-0 left-0 right-0 px-5 pb-6 z-10 space-y-2">
          <span className="inline-flex items-center gap-1.5 bg-[#008282] text-white text-[10px] font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full">
            ✦ Featured Event
          </span>
          <h1 className="text-[22px] md:text-[28px] font-extrabold text-white leading-tight drop-shadow-sm">
            {data.title}
          </h1>
          {data.location && (
            <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-3 py-1.5">
              <FiMapPin className="text-[#5de0e0] text-[12px] flex-shrink-0" />
              <span className="text-[12px] font-semibold text-white/90 leading-none">
                {data.location}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ─── BODY ─── */}
      <div className="px-4 pt-5 space-y-3 max-w-2xl md:mx-auto md:px-6">
        {/* ── TICKET CARD ── */}
        <div className="bg-white rounded-[24px] border border-gray-100 shadow-[0_2px_16px_rgba(0,130,130,0.08)] overflow-hidden">
          {/* ticket top strip */}
          <div className="h-1.5 w-full bg-[#008282]" />

          <div className="px-4 py-4 flex items-center gap-4 relative">
            {/* notch left */}
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-50 border border-gray-100 z-10" />
            {/* notch right */}
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-50 border border-gray-100 z-10" />

            {/* dashed separator */}
            <div className="absolute left-[68px] top-0 bottom-0 border-l border-dashed border-gray-200" />

            {/* date block */}
            <div className="w-14 h-14 rounded-2xl bg-[#e6f7f7] flex flex-col items-center justify-center flex-shrink-0">
              <FiCalendar className="text-[#008282] text-[30px]" />

              <span className="text-[22px] font-extrabold text-[#008282] leading-none">
                {data.date?.split(" ")[1]}
              </span>
              <span className="text-[9px] font-bold text-[#008282] tracking-widest uppercase mt-0.5">
                {data.date?.split(" ")[2]}
              </span>
            </div>
            {/* date info */}
            <div className="flex-1 pl-2">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Tanggal Acara
              </p>
              <p className="text-[14px] font-bold text-gray-900 mt-0.5">
                {data.date}
              </p>
              <div className="inline-flex items-center gap-1.5 bg-[#e6f7f7] rounded-full px-2.5 py-1 mt-1.5">
                <FiClock className="text-[#000000] text-[11px]" />
                <span className="text-[11px] font-bold text-[#008282]">
                  {data.timeDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── INFO GRID ── */}
        <div className="grid grid-cols-2 gap-3">
          {/* Durasi */}
          <div className="bg-[#f7fafa] rounded-[18px] border border-[#e0f2f2] p-4">
            <div className="w-8 h-8 rounded-xl bg-[#008282]/10 flex items-center justify-center mb-2">
              <FiClock className="text-[#008282] text-[15px]" />
            </div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Estimasi Durasi
            </p>
            <p className="text-[15px] font-extrabold text-gray-900 mt-0.5">
              {data.duration ?? "2 jam 30 mnt"}
            </p>
            <p className="text-[11px] text-gray-400 mt-0.5">Pada Acara</p>
          </div>

          {/* Harga */}
          <div className="bg-[#008282] rounded-[18px] p-4 relative overflow-hidden">
            {/* decorative circle */}
            <div className="absolute -right-4 -top-4 w-16 h-16 rounded-full bg-white/10" />
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center mb-2">
              <FiTag className="text-white text-[15px]" />
            </div>
            <p className="text-[10px] font-bold text-white/70 uppercase tracking-wider">
              Harga mulai
            </p>
            <p className="text-[15px] font-extrabold text-white mt-0.5">
              Rp {data.price?.toLocaleString("id-ID") ?? "—"}
            </p>
            <p className="text-[11px] text-white/60 mt-0.5">
              Per orang 
            </p>
          </div>
        </div>

        {/* ── ABOUT ── */}
        <div className="bg-white rounded-[20px] border border-gray-100 p-4 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 rounded-full bg-[#008282]" />
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Tentang Acara
            </p>
          </div>
          <p className="text-[13px] text-gray-500 leading-relaxed font-medium">
            {data.description}
          </p>
        </div>

        {/* ── HIGHLIGHTS (opsional, tampil jika ada) ── */}
        {data.highlights?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {data.highlights.map((tag, i) => (
              <span
                key={i}
                className="text-[11px] font-bold text-[#008282] bg-[#e6f7f7] px-3 py-1.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ─── STICKY CTA ─── */}
      <div className="fixed bottom-0 left-0 right-0 md:left-60 z-30 px-4 pb-6 pt-3 bg-white/90 backdrop-blur-md border-t border-gray-100">
        <button
          onClick={() =>
            navigate("/checkout", {
              state: {
                data,
                type: "banner",
              },
            })
          }
          className="w-full max-w-2xl mx-auto flex items-center justify-center gap-2.5 bg-[#008282] hover:bg-[#006666] active:scale-[0.98] text-white rounded-[18px] py-4 text-[14px] font-extrabold transition-all duration-150 shadow-[0_4px_20px_rgba(0,130,130,0.35)]"
        >
          {/* gift/ticket icon */}
          <svg
            className="w-[18px] h-[18px] flex-shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M20 12V22H4V12" />
            <path d="M22 7H2v5h20V7z" />
            <path d="M12 22V7" />
            <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
            <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
          </svg>
          Pesan Tiket Sekarang
        </button>
      </div>
    </div>
  );
};

export default BannerDetail;
