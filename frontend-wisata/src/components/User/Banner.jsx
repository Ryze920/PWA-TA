// src/components/User/Banner.jsx
import { useState, useEffect } from "react";
import ResponsiveImage from "../services/ResponsiveImage";
import { useNavigate } from "react-router-dom";

const Banner = ({ banners }) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const bannerList = Array.isArray(banners) ? banners : [banners];

  useEffect(() => {
    if (bannerList.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bannerList.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [bannerList.length]);

  if (!bannerList.length) return null;

  return (
    <div
      onClick={() => navigate(`/detail/banner/${bannerList[currentIndex].id}`)}
      className="relative rounded-3xl overflow-hidden h-[200px] shadow-xl cursor-pointer group"
    >
      {/* Slider track */}
      <div
        className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {bannerList.map((data, index) => (
          <div
            key={data.id || index}
            className="w-full h-full flex-shrink-0 relative"
          >
            <ResponsiveImage
              imageSet={data.image}
              alt={data.image?.alt || data.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-4">
              {/* Tag */}
              <div
                className="inline-flex items-center gap-1 bg-[#00f37a] text-[#1a1a2e] text-[10px] font-extrabold px-3 py-1 rounded-full w-fit mb-2 uppercase tracking-wider"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                ⚡ Event Terbaru
              </div>

              <h3
                className="font-extrabold text-white text-xl leading-tight"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {data.title}
              </h3>

              <div className="flex justify-between items-center mt-1.5">
                <span className="text-white/70 text-[11px] flex items-center gap-1">
                  ⏱ {data.startTime} - {data.endTime}
                </span>
                <div className="text-right">
                  <div
                    className="text-[#ffb654] font-extrabold text-2xl leading-none"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {data.date?.split(" ")[1]}
                  </div>
                  <div className="text-white/60 text-[10px]">
                    {data.date?.split(" ")[2]} {data.date?.split(" ")[3]}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      {bannerList.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {bannerList.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? "bg-[#ffb654] w-5"
                  : "bg-white/40 w-1.5 hover:bg-white"
              }`}
            />
          ))}
        </div>
      )}

      {/* Ticket notch cutouts */}
      <div className="absolute top-1/2 -left-2 w-4 h-4 bg-[#f0ebe3] rounded-full -translate-y-1/2 z-20" />
      <div className="absolute top-1/2 -right-2 w-4 h-4 bg-[#f0ebe3] rounded-full -translate-y-1/2 z-20" />
    </div>
  );
};

export default Banner;
