// src/Pages/BannerDetail.jsx
import { FiArrowLeft, FiMapPin, FiClock, FiCalendar } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import ResponsiveImage from "../../components/services/ResponsiveImage";
import CheckoutPage from "../../Pages/CheckoutPage";

const BannerDetail = ({ data }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-28 md:pl-60">
      {/* HERO IMAGE */}
      <div className="relative h-[300px] md:h-[400px] bg-[#0a3d3d] overflow-hidden">
        <ResponsiveImage
          imageSet={data.image}
          alt={data.title}
          className="w-full h-full object-cover opacity-80"
        />
        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

        {/* back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-12 left-4 md:top-6 z-10 w-9 h-9 rounded-[12px] bg-white/15 border border-white/25 flex items-center justify-center"
        >
          <FiArrowLeft className="text-white text-base" />
        </button>

        {/* hero content */}
        <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
          <div className="inline-flex items-center gap-1 bg-yellow-400 rounded-[8px] px-2.5 py-1 mb-2">
            <span className="text-[10px] font-extrabold text-gray-900 tracking-wide">
              ✦ FEATURED EVENT
            </span>
          </div>
          <h1 className="text-[22px] md:text-[28px] font-extrabold text-white leading-tight">
            {data.title}
          </h1>
          {data.location && (
            <div className="flex items-center gap-1.5 mt-2 bg-white/15 border border-white/20 rounded-full px-3 py-1.5 w-fit">
              <FiMapPin className="text-white/80 text-[11px]" />
              <span className="text-[11px] font-semibold text-white/85">
                {data.location}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* BODY */}
      <div className="px-4 pt-5 space-y-4 max-w-2xl md:mx-auto md:px-6">
        {/* Date & Time card — ticket notch effect */}
        <div className="bg-white rounded-[20px] border border-black/[0.07] px-4 py-3.5 flex items-center gap-4 relative overflow-hidden">
          {/* ticket notch */}
          <div className="absolute top-1/2 -left-2 w-4 h-4 bg-[#f6f7f9] rounded-full -translate-y-1/2 z-10" />
          <div className="absolute top-1/2 -right-2 w-4 h-4 bg-[#f6f7f9] rounded-full -translate-y-1/2 z-10" />

          {/* calendar icon block */}
          <div className="w-12 h-12 rounded-[14px] bg-[#e0f2f1] flex flex-col items-center justify-center flex-shrink-0">
            <span className="text-xl font-extrabold text-[#008080] leading-none">
              {data.date?.split(" ")[1]}
            </span>
            <span className="text-[9px] font-bold text-[#008080] tracking-wide mt-0.5">
              {data.date?.split(" ")[2]}
            </span>
          </div>

          <div className="flex-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
              Tanggal Acara
            </p>
            <p className="text-[14px] font-bold text-gray-900 mt-0.5">
              {data.date}
            </p>
            <div className="inline-flex items-center gap-1 bg-[#e0f2f1] rounded-[8px] px-2 py-1 mt-1.5">
              <FiClock className="text-[#008080] text-[11px]" />
              <span className="text-[11px] font-bold text-[#008080]">
                {data.timeDisplay}
              </span>
            </div>
          </div>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-[16px] border border-black/[0.07] p-3.5">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
              Durasi
            </p>
            <p className="text-[14px] font-extrabold text-gray-900 mt-1">
              {data.duration ?? "2 jam 30 mnt"}
            </p>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Per sesi pertunjukan
            </p>
          </div>
          <div className="bg-white rounded-[16px] border border-black/[0.07] p-3.5">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
              Harga mulai
            </p>
            <p className="text-[14px] font-extrabold text-[#008080] mt-1">
              Rp {data.price?.toLocaleString("id-ID") ?? "—"}
            </p>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Per orang · Dewasa
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-[20px] border border-black/[0.07] p-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-2">
            Tentang Acara
          </p>
          <p className="text-[13px] text-gray-500 leading-relaxed font-medium">
            {data.description}
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate("/checkout", { state: { data } })}
          className="w-full bg-[#008080] text-white rounded-[18px] py-4 text-[14px] font-extrabold flex items-center justify-center gap-2 hover:bg-[#005f5f] transition-colors active:scale-[0.98]"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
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
