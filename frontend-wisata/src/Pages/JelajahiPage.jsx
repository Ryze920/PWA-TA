// src/Pages/JelajahiPage.jsx

import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import ResponsiveImage from "../components/services/ResponsiveImage";
import SkeletonCard from "../components/services/SkeletonCard";
import { FaWhatsapp, FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import { jelajahiApi } from "../services/jelajahiApi";
import { FaFire } from "react-icons/fa";

const JelajahiPage = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [places, setPlaces] = useState([]);
  useEffect(() => {
    const fetchJelajahi = async () => {
      try {
        setLoading(true);

        const data = await jelajahiApi.getAll();

        setPlaces(data);
      } catch (error) {
        console.error("Gagal mengambil data jelajahi dari backend:", error);
        console.log("Fallback ke data jelajahidata.js");
      } finally {
        setLoading(false);
      }
    };

    fetchJelajahi();
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-28 md:pl-60">
      {/* HEADER */}
      <div className="bg-[#008080] px-5 pt-12 pb-20 relative overflow-hidden md:pt-10 md:pb-16 md:px-10">
        <div className="absolute -top-14 -right-14 w-44 h-44 rounded-full bg-white/[0.06]" />
        <div className="absolute -bottom-10 left-8 w-24 h-24 rounded-full bg-white/[0.04]" />

        <div className="relative z-10 max-w-2xl">
          <p className="text-xs text-white/60 font-semibold uppercase tracking-widest mb-1">
            Wisata Kuliner & Penginapan Kahyangan
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            Explore <span className="text-yellow-400">Kahyangan </span>
          </h1>
          <p className="text-teal-100/80 mt-2 text-sm">
            Tempat Nongkrong dan Staycation paling hits!{" "}
            <FaFire className="inline-block ml-1" />
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-4 -mt-10 relative z-10 md:px-8 lg:px-12">
        {/* MOBILE */}
        <div className="flex flex-col gap-4 md:hidden">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : places.map((place) => (
                <MobileCard key={place.id} place={place} navigate={navigate} />
              ))}
        </div>

        {/* DESKTOP */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : places.map((place) => (
                <DesktopCard key={place.id} place={place} navigate={navigate} />
              ))}
        </div>
      </div>
    </div>
  );
};

/* ---- MOBILE CARD ---- */
const MobileCard = ({ place, navigate }) => {
  const description = place.description || place.desc || "-";

  return (
    <div
      className="bg-white rounded-[20px] overflow-hidden border border-black/[0.06] flex gap-3 p-3 active:scale-[0.98] transition-transform cursor-pointer"
      onClick={() => navigate(`/detail/jelajah/${place.id}`)}
    >
      <div className="w-[90px] h-[90px] rounded-2xl overflow-hidden flex-shrink-0">
        <ResponsiveImage
          imageSet={place.image}
          alt={place.image?.alt || place.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
        <div>
          <p className="text-[13px] font-extrabold text-gray-900 truncate">
            {place.name}
          </p>

          <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-2 leading-relaxed">
            {description}
          </p>

          <SocialLinks place={place} />
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-[10px] font-bold text-[#008080] bg-[#e0f2f1] px-2 py-1 rounded-lg">
            {place.category}
          </span>

          <button
            type="button"
            className="bg-[#008080] text-white text-[10px] font-bold px-3 py-1.5 rounded-xl"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/detail/jelajah/${place.id}`);
            }}
          >
            Detail →
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---- DESKTOP CARD ---- */
const DesktopCard = ({ place, navigate }) => {
  const description = place.description || place.desc || "-";

  return (
    <div
      className="bg-white rounded-[20px] overflow-hidden border border-black/[0.06] cursor-pointer group hover:shadow-lg hover:shadow-teal-100 transition-all duration-300"
      onClick={() => navigate(`/detail/jelajah/${place.id}`)}
    >
      <div className="h-48 overflow-hidden relative">
        <ResponsiveImage
          imageSet={place.image}
          alt={place.image?.alt || place.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <span className="absolute bottom-3 left-3 text-[10px] font-bold text-white bg-[#008080]/80 backdrop-blur-sm px-2 py-1 rounded-lg">
          {place.category}
        </span>
      </div>

      <div className="p-4">
        <h3 className="text-[15px] font-extrabold text-gray-900 group-hover:text-[#008080] transition-colors truncate">
          {place.name}
        </h3>

        <p className="text-[12px] text-gray-400 mt-1 line-clamp-2 leading-relaxed">
          {description}
        </p>

        <SocialLinks place={place} />

        <button
          type="button"
          className="mt-4 w-full bg-[#008080] text-white text-[12px] font-bold py-2.5 rounded-2xl hover:bg-[#005f5f] transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/detail/jelajah/${place.id}`);
          }}
        >
          Detail →
        </button>
      </div>
    </div>
  );
};

// Sosial media dan kontak helper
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

const SocialLinks = ({ place }) => {
  const sosialMedia = place.sosialMedia || place.SosialMedia || {};
  const phone = normalizePhone(place.contact);

  const hasWhatsapp = Boolean(place.contact);
  const hasInstagram = Boolean(sosialMedia.Instagram);
  const hasFacebook = Boolean(sosialMedia.Facebook);
  const hasTiktok = Boolean(sosialMedia.tiktok || sosialMedia.Tiktok);

  if (!hasWhatsapp && !hasInstagram && !hasFacebook && !hasTiktok) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 mt-2">
      {hasWhatsapp && (
        <a
          href={`https://wa.me/${phone}`}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-7 h-7 rounded-full bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-100 transition-colors"
          title="WhatsApp"
        >
          <FaWhatsapp className="text-sm" />
        </a>
      )}

      {hasInstagram && (
        <a
          href={createSocialUrl("instagram", sosialMedia.Instagram)}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-7 h-7 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center hover:bg-pink-100 transition-colors"
          title="Instagram"
        >
          <FaInstagram className="text-sm" />
        </a>
      )}

      {hasFacebook && (
        <a
          href={createSocialUrl("facebook", sosialMedia.Facebook)}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors"
          title="Facebook"
        >
          <FaFacebookF className="text-xs" />
        </a>
      )}

      {hasTiktok && (
        <a
          href={createSocialUrl(
            "tiktok",
            sosialMedia.tiktok || sosialMedia.Tiktok,
          )}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-7 h-7 rounded-full bg-gray-100 text-gray-800 flex items-center justify-center hover:bg-gray-200 transition-colors"
          title="TikTok"
        >
          <FaTiktok className="text-xs" />
        </a>
      )}
    </div>
  );
};

export default JelajahiPage;
