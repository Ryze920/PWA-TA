// src/components/User/Banner.jsx

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight, FiCalendar, FiClock, FiMapPin } from "react-icons/fi";

import ResponsiveImage from "../services/ResponsiveImage";

const Banner = ({ banners }) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const bannerList = useMemo(() => {
    if (!banners) return [];

    const list = Array.isArray(banners) ? banners : [banners];

    return list.filter((banner) => banner && banner.isActive !== false);
  }, [banners]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [bannerList.length]);

  useEffect(() => {
    if (bannerList.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bannerList.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [bannerList.length]);

  if (!bannerList.length) return null;

  const currentBanner = bannerList[currentIndex];

  const handleNavigate = () => {
    if (!currentBanner?.id) return;
    navigate(`/detail/banner/${currentBanner.id}`);
  };

  const getDateInfo = (date) => {
    if (!date) {
      return {
        day: "TBA",
        month: "",
        full: "Tanggal belum tersedia",
      };
    }

    const cleanDate = date.replace(",", "");
    const parts = cleanDate.split(" ").filter(Boolean);

    return {
      day: parts[1] || parts[0] || "TBA",
      month: `${parts[2] || ""} ${parts[3] || ""}`.trim(),
      full: date,
    };
  };

  const formatPrice = (price) => {
    if (!price) return "Gratis / Info lanjut";
    return `Rp ${Number(price).toLocaleString("id-ID")}`;
  };

  return (
    <div className="relative">
      <div
        onClick={handleNavigate}
        className="
          relative h-[214px] md:h-[260px] overflow-hidden rounded-[28px]
          bg-[#0f172a] shadow-[0_18px_45px_rgba(0,128,128,0.18)]
          cursor-pointer group border border-white/50
        "
      >
        {/* Slider */}
        <div
          className="flex w-full h-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {bannerList.map((data, index) => {
            const dateInfo = getDateInfo(data.date);

            return (
              <div
                key={data.id || index}
                className="w-full h-full flex-shrink-0 relative"
              >
                {/* Image / fallback */}
                {data.image ? (
                  <ResponsiveImage
                    imageSet={data.image}
                    alt={data.image?.alt || data.title || "Banner Event"}
                    className="
                      w-full h-full object-cover
                      transition-transform duration-700 ease-out
                    "
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#008080] via-[#006b6b] to-[#102a43] flex items-center justify-center">
                    <p className="text-white/80 text-sm font-bold">
                      Banner belum memiliki gambar
                    </p>
                  </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/5" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_35%)]" />

                {/* Top chips */}
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between gap-3 z-10">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/16 border border-white/20 backdrop-blur-md px-3 py-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00f37a]" />
                    <span className="text-[10px] font-extrabold text-white uppercase tracking-[0.12em]">
                      Event Terbaru
                    </span>
                  </div>

                  <div className="min-w-[54px] rounded-2xl bg-black/16 border border-white/20 backdrop-blur-md px-2.5 py-2 text-center">
                    <p className="text-[10px] leading-none font-black text-[#ffffff]">
                      {dateInfo.day}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-4 md:p-5">
                  <div className="max-w-[85%]">
                    <h3 className="text-white text-[21px] md:text-[28px] font-black leading-[1.08] line-clamp-2 tracking-tight">
                      {data.title || "Event Wisata Terbaru"}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-white/14 border border-white/15 px-2.5 py-1.5 backdrop-blur-md">
                        <FiClock className="text-white/80 text-[12px]" />
                        <span className="text-[11px] font-bold text-white/80">
                          {data.startTime || "-"} - {data.endTime || "-"}
                        </span>
                      </div>

                      {data.location && (
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/14 border border-white/15 px-2.5 py-1.5 backdrop-blur-md max-w-[160px]">
                          <FiMapPin className="text-white/80 text-[12px] flex-shrink-0" />
                          <span className="text-[11px] font-bold text-white/80 truncate">
                            {data.location}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <p className="text-[12px] font-semibold text-white/60">
                        Mulai dari
                      </p>
                      <p className="text-[15px] font-black text-[#ffcf5c]">
                        {formatPrice(data.price)}
                      </p>
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/detail/banner/${data.id}`);
                    }}
                    className="
                      absolute right-4 bottom-4 md:right-5 md:bottom-5
                      w-11 h-11 rounded-2xl bg-white text-[#008080]
                      flex items-center justify-center shadow-lg
                      group-hover:scale-105 group-hover:rotate-[-6deg]
                      transition-all duration-300
                    "
                  >
                    <FiArrowRight className="text-lg" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slider dots */}
        {bannerList.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
            {bannerList.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                className={`
                  h-1.5 rounded-full transition-all duration-300
                  ${
                    currentIndex === idx
                      ? "w-6 bg-[#ffcf5c]"
                      : "w-1.5 bg-white/45 hover:bg-white/80"
                  }
                `}
              />
            ))}
          </div>
        )}

        {/* Decorative ticket cutouts */}
        <div className="absolute top-1/2 -left-2.5 w-5 h-5 bg-[#f6f7f9] rounded-full -translate-y-1/2 z-20" />
        <div className="absolute top-1/2 -right-2.5 w-5 h-5 bg-[#f6f7f9] rounded-full -translate-y-1/2 z-20" />
      </div>

      {/* Mini caption bawah */}
      <div className="mt-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400">
          <FiCalendar className="text-[#008080]" />
          <span>{currentBanner?.date || "Event pilihan Negeri Khayangan"}</span>
        </div>

        <span className="text-[11px] font-extrabold text-[#008080]">
          {currentIndex + 1}/{bannerList.length}
        </span>
      </div>
    </div>
  );
};

export default Banner;
