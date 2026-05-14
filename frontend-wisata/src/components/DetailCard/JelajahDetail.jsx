// src/components/DetailCard/JelajahDetail.jsx
import { useNavigate } from "react-router-dom";
import ResponsiveImage from "../../components/services/ResponsiveImage";
import {
  FiArrowLeft,
  FiMapPin,
  FiInstagram,
  FiMessageCircle,
} from "react-icons/fi";

const JelajahDetail = ({ data }) => {
  const navigate = useNavigate();

  const igHandle = data.SosialMedia?.Instagram?.replace("@", "");
  const igLink = igHandle ? `https://instagram.com/${igHandle}` : "#";
  const waNumber = data.contact?.replace(/^0/, "62");
  const waLink = waNumber ? `https://wa.me/${waNumber}` : "#";

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-10 md:pl-[220px]">
      {!data && <div>Data tidak ditemukan</div>}
      <div className="relative h-[260px] md:h-[220px] overflow-hidden">
        <ResponsiveImage
          imageSet={data.image}
          alt={data.image?.alt || data.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent" />

        {/* back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-12 left-4 md:top-3 z-10 w-9 h-9 rounded-[12px]
                     bg-black/30 backdrop-blur-md border border-white/15
                     flex items-center justify-center"
        >
          <FiArrowLeft className="text-white text-base" />
        </button>

        {/* hero info */}
        <div
          className="absolute bottom-4 left-0 right-0 px-5 pb-5 z-10
                        md:flex md:items-end md:justify-between md:px-6 md:pb-4"
        >
          <div>
            <div
              className="inline-block bg-white/18 border border-white/25 rounded-[8px]
                            px-2.5 py-1 text-[9px] font-extrabold text-white uppercase tracking-[0.8px] mb-2"
            >
              {data.category}
            </div>
            <h1 className="text-[20px] md:text-[18px] font-extrabold text-white leading-tight">
              {data.name}
            </h1>
          </div>
          {data.rating && (
            <div
              className="inline-flex items-center gap-1.5 bg-white/18 border border-white/20
                            rounded-full px-3 py-1.5 mt-3 md:mt-0"
            >
              <svg
                className="w-[10px] h-[10px] fill-yellow-400"
                viewBox="0 0 24 24"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span className="text-[11px] font-extrabold text-white">
                {data.rating}
              </span>
            </div>
          )}
        </div>
      </div>
      {/* CONTENT — rounded card pulled up on mobile, flat on desktop */}
      <div
        className="bg-[#f6f7f9] rounded-t-[24px] -mt-5 relative z-10 px-4 pt-5
                      md:rounded-none md:mt-0 md:px-6 md:pt-4
                      flex flex-col gap-3 max-w-2xl md:mx-auto"
      >
        {/* Info grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-[16px] border border-black/[0.07] p-3 flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-[10px] bg-[#e0f2f1] flex items-center justify-center flex-shrink-0">
              <FiMapPin className="text-[#008080] text-sm" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
                Lokasi
              </p>
              <p className="text-[11px] font-bold text-gray-800 mt-0.5 leading-tight line-clamp-2">
                {data.location || "Area Wisata"}
              </p>
            </div>
          </div>
          <div className="bg-white rounded-[16px] border border-black/[0.07] p-3 flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-[10px] bg-[#e0f2f1] flex items-center justify-center flex-shrink-0">
              <span className="text-[10px] font-black text-[#008080]">Rp</span>
            </div>
            <div>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
                Estimasi
              </p>
              <p className="text-[11px] font-bold text-[#008080] mt-0.5 leading-tight">
                {data.priceRange}
              </p>
            </div>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex gap-2.5">
          {data.contact && (
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-[#00d166] text-[#0a2e1a] flex items-center justify-center
                            gap-2 py-3 rounded-[14px] text-[12px] font-extrabold
                            hover:brightness-95 transition-all active:scale-[0.98]"
            >
              <FiMessageCircle className="text-[14px]" />
              Hubungi WA
            </a>
          )}
          {data.SosialMedia?.Instagram && (
            <a
              href={igLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600
               text-white flex items-center justify-center gap-2 py-3 rounded-[14px]
               text-[12px] font-extrabold hover:opacity-90 transition-opacity active:scale-[0.98]"
            >
              <FiInstagram className="text-[14px]" />
              Instagram
            </a>
          )}
        </div>

        {/* Divider */}
        <div className="h-px bg-black/[0.07]" />

        {/* Description */}
        <div className="bg-white rounded-[18px] border border-black/[0.07] p-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-2">
            Tentang Tempat Ini
          </p>
          <p className="text-[12px] text-gray-500 leading-relaxed font-medium">
            {data.desc}
          </p>
        </div>

        {/* Tags */}
        {data.tags?.length > 0 && (
          <div className="bg-white rounded-[18px] border border-black/[0.07] p-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-3">
              Highlight
            </p>
            <div className="flex flex-wrap gap-2">
              {data.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-bold text-gray-600 bg-gray-50
                             border border-gray-100 px-2.5 py-1.5 rounded-[10px]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JelajahDetail;
