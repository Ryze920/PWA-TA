// src/components/DetailCard/JelajahDetail.jsx

import { useNavigate } from "react-router-dom";
import ResponsiveImage from "../../components/services/ResponsiveImage";
import {
  FiArrowLeft,
  FiMapPin,
  FiMessageCircle,
  FiPhone,
} from "react-icons/fi";

import { FaInstagram, FaFacebookF, FaTiktok, FaWhatsapp } from "react-icons/fa";

const normalizePhone = (phone) => {
  if (!phone) return "";

  let cleaned = phone.replace(/\D/g, "");

  if (cleaned.startsWith("0")) {
    cleaned = `62${cleaned.slice(1)}`;
  }

  return cleaned;
};

const createSocialUrl = (platform, value) => {
  if (!value) return "#";

  if (value.startsWith("http")) return value;

  const cleanValue = value.replace("@", "");

  if (platform.toLowerCase() === "instagram") {
    return `https://instagram.com/${cleanValue}`;
  }

  if (platform.toLowerCase() === "facebook") {
    return `https://facebook.com/${cleanValue}`;
  }

  if (platform.toLowerCase() === "tiktok") {
    return `https://www.tiktok.com/@${cleanValue}`;
  }

  return "#";
};

const JelajahDetail = ({ data }) => {
  const navigate = useNavigate();

  if (!data) {
    return <div>Data tidak ditemukan</div>;
  }

  const sosialMedia = data.sosialMedia || data.SosialMedia || {};

  const instagram = sosialMedia.Instagram || sosialMedia.instagram;
  const facebook = sosialMedia.Facebook || sosialMedia.facebook;
  const tiktok = sosialMedia.tiktok || sosialMedia.Tiktok;

  const waNumber = normalizePhone(data.contact);
  const waLink = waNumber ? `https://wa.me/${waNumber}` : "#";

  const igLink = createSocialUrl("instagram", instagram);
  const fbLink = createSocialUrl("facebook", facebook);
  const tiktokLink = createSocialUrl("tiktok", tiktok);

  const lokasi = data.lokasi || data.location || "Area Wisata";
  const description = data.description || data.desc || "-";

  const hasSocial = data.contact || instagram || facebook || tiktok;

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-10 md:pl-[220px]">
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

            <p className="text-[11px] text-white/75 mt-1 flex items-center gap-1">
              <FiMapPin />
              {lokasi}
            </p>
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

      {/* CONTENT */}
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
                {lokasi}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-[16px] border border-black/[0.07] p-3 flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-[10px] bg-[#e0f2f1] flex items-center justify-center flex-shrink-0">
              <span className="text-[10px] font-black text-[#008080]">Rp</span>
            </div>

            <div>
              <p className="text-[9px] font-bold text-gray-400  tracking-wide">
                Estimasi Harga/orang
              </p>
              <p className="text-[11px] font-bold text-[#008080] mt-0.5 leading-tight">
                {data.priceRange || "-"}
              </p>
            </div>
          </div>
        </div>

        {/* Contact card */}
        {hasSocial && (
          <div className="bg-white rounded-[18px] border border-black/[0.07] p-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-3">
              Kontak & Media Sosial
            </p>

            {data.contact && (
              <div className="flex items-center gap-2 mb-3"></div>
            )}

            <div className="flex flex-wrap gap-2">
              {instagram && (
                <a
                  href={igLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-pink-50 text-pink-600 px-3 py-2 rounded-[12px] text-[11px] font-extrabold hover:bg-pink-100 transition-colors"
                >
                  <FaInstagram className="text-sm" />
                  Instagram
                </a>
              )}

              {facebook && (
                <a
                  href={fbLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-2 rounded-[12px] text-[11px] font-extrabold hover:bg-blue-100 transition-colors"
                >
                  <FaFacebookF className="text-xs" />
                  Facebook
                </a>
              )}

              {tiktok && (
                <a
                  href={tiktokLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-gray-100 text-gray-800 px-3 py-2 rounded-[12px] text-[11px] font-extrabold hover:bg-gray-200 transition-colors"
                >
                  <FaTiktok className="text-xs" />
                  TikTok
                </a>
              )}
            </div>
          </div>
        )}

        {/* CTA buttons lama, tetap dipertahankan untuk quick action */}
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
        </div>

        {/* Divider */}
        <div className="h-px bg-black/[0.07]" />

        {/* Description */}
        <div className="bg-white rounded-[18px] border border-black/[0.07] p-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-2">
            Tentang Tempat Ini
          </p>
          <p className="text-[12px] text-gray-500 leading-relaxed font-medium">
            {description}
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
