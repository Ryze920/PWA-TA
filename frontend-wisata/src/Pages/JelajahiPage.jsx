// src/Pages/JelajahiPage.jsx
import { eateriesData } from "../data/jelajahidata";
import ResponsiveImage from "../components/services/ResponsiveImage";
import { useNavigate } from "react-router-dom";
import SkeletonCard from "../components/services/SkeletonCard";
import LoadingScreen from "../components/services/LoadingScreen";
import { useState, useEffect } from "react";

const JelajahiPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  // --- 2. EFEK LOADING Skeleton  ---
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-28 md:pl-60">
      {/* HEADER */}
      <div className="bg-[#008080] px-5 pt-12 pb-20 relative overflow-hidden md:pt-10 md:pb-16 md:px-10">
        <div className="absolute -top-14 -right-14 w-44 h-44 rounded-full bg-white/[0.06]" />
        <div className="absolute -bottom-10 left-8 w-24 h-24 rounded-full bg-white/[0.04]" />
        <div className="relative z-10 max-w-2xl">
          <p className="text-xs text-white/60 font-semibold uppercase tracking-widest mb-1">
            Discover
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            Explore <span className="text-yellow-400">Flavor.</span>
          </h1>
          <p className="text-teal-100/80 mt-2 text-sm">
            Tempat nongkrong UMKM paling hits! 🔥
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-4 -mt-10 relative z-10 md:px-8 lg:px-12">
        {/* MOBILE: vertical scroll cards */}
        <div className="flex flex-col gap-4 md:hidden">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : eateriesData.map((place) => (
                <MobileCard key={place.id} place={place} navigate={navigate} />
              ))}
        </div>

        {/* DESKTOP: grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : eateriesData.map((place) => (
                <DesktopCard key={place.id} place={place} navigate={navigate} />
              ))}
        </div>
      </div>
    </div>
  );
};

/* ---- MOBILE CARD ---- */
const MobileCard = ({ place, navigate }) => (
  <div
    className="bg-white rounded-[20px] overflow-hidden border border-black/[0.06] flex gap-3 p-3 active:scale-[0.98] transition-transform cursor-pointer"
    onClick={() => navigate(`/detail/jelajah/${place.id}`)}
  >
    <div className="w-[90px] h-[90px] rounded-2xl overflow-hidden flex-shrink-0">
      <ResponsiveImage
        imageSet={place.image}
        alt={place.image.alt}
        className="w-full h-full object-cover"
      />
    </div>
    <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
      <div>
        <p className="text-[13px] font-extrabold text-gray-900 truncate">
          {place.name}
        </p>
        <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-2 leading-relaxed">
          {place.desc}
        </p>
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-[10px] font-bold text-[#008080] bg-[#e0f2f1] px-2 py-1 rounded-lg">
          {place.category}
        </span>
        <button
          className="bg-[#008080] text-white text-[10px] font-bold px-3 py-1.5 rounded-xl"
          onClick={() => navigate(`/detail/jelajah/${place.id}`)}
        >
          Detail →
        </button>
      </div>
    </div>
  </div>
);

/* ---- DESKTOP CARD ---- */
const DesktopCard = ({ place, navigate }) => (
  <div className="bg-white rounded-[20px] overflow-hidden border border-black/[0.06] cursor-pointer group hover:shadow-lg hover:shadow-teal-100 transition-all duration-300">
    <div className="h-48 overflow-hidden relative">
      <ResponsiveImage
        imageSet={place.image}
        alt={place.image.alt}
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
        {place.desc}
      </p>
      <button
        className="mt-4 w-full bg-[#008080] text-white text-[12px] font-bold py-2.5 rounded-2xl hover:bg-[#005f5f] transition-colors"
        onClick={() => navigate(`/detail/jelajah/${place.id}`)}
      >
        Detail →
      </button>
    </div>
  </div>
);

export default JelajahiPage;
