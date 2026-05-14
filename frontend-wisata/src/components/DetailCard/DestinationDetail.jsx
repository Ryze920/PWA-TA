// src/components/User/DestinationDetail.jsx
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiMapPin, FiUsers } from "react-icons/fi";
import ResponsiveImage from "../services/ResponsiveImage";

const DestinationDetail = ({ data }) => {
  const navigate = useNavigate();

  if (!data)
    return (
      <div className="min-h-screen bg-[#f6f7f9] flex items-center justify-center">
        <p className="text-gray-400 font-semibold">Data tidak ditemukan</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-8 md:pl-60">
      {/* HERO */}
      <div className="relative h-[280px] md:h-[380px] overflow-hidden">
        <div className=" bg-black/20 blur-xl absolute w-full h-full "></div>
        <ResponsiveImage
          imageSet={data.image}
          alt={data.image?.alt || data.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

        <button
          onClick={() => navigate(-1)}
          className="absolute top-12 left-4 md:top-6 z-10 w-9 h-9 rounded-[12px] bg-white/15 border border-white/25 flex items-center justify-center"
        >
          <FiArrowLeft className="text-white text-base" />
        </button>
        <button className="absolute top-12 right-4 md:top-6 z-10 w-9 h-9 rounded-[12px] bg-white/15 border border-white/25 flex items-center justify-center"></button>

        <div className="absolute bottom-4 lg:bottom-0 left-0 right-0 p-5 z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 rounded-full px-3 py-1.5 mb-2">
            <FiMapPin className="text-white/80 text-[11px]" />
            <span className="text-[11px] font-semibold text-white/85">
              {data.location}
            </span>
          </div>
          <h1 className="text-[23px] md:text-[30px] font-extrabold text-white leading-tight">
            {data.title}
          </h1>
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-4 -mt-7 relative z-10 space-y-3 max-w-2xl md:mx-auto md:px-6">
        {/* Stat row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { val: data.category ?? "—", label: "Kategori" },
            { val: data.duration ?? "—", label: "Durasi" },
            { val: `${data.maxPassengers} Org`, label: "Maks. Pax" },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-[16px] border border-black/[0.07] p-3 text-center"
            >
              <p
                className={`text-[15px] font-extrabold ${i === 0 ? "text-[#008080]" : "text-gray-900"}`}
              >
                {s.val}
              </p>
              <p className="text-[10px] font-600 text-gray-400 mt-0.5">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Description */}
        {data.description && (
          <div className="bg-white rounded-[20px] border border-black/[0.07] p-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-2">
              Tentang Destinasi
            </p>
            <p className="text-[13px] text-gray-500 leading-relaxed font-medium">
              {data.description}
            </p>
          </div>
        )}

        {/* Route */}
        {data.route?.length > 0 && (
          <div className="bg-white rounded-[20px] border border-black/[0.07] p-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-4">
              Rute Perjalanan
            </p>
            <div className="flex flex-col">
              {data.route.map((stop, i) => {
                const isFirst = i === 0;
                const isLast = i === data.route.length - 1;
                return (
                  <div key={i} className="flex items-start gap-3 relative">
                    {/* dot + line */}
                    <div className="flex flex-col items-center flex-shrink-0 pt-0.5">
                      <div
                        className={`w-6 h-6 rounded-[8px] flex items-center justify-center flex-shrink-0
                        ${isFirst ? "bg-[#008080]" : isLast ? "bg-gray-900" : "bg-[#e0f2f1]"}`}
                      >
                        <FiMapPin
                          className={`text-[10px] ${isFirst || isLast ? "text-white" : "text-[#008080]"}`}
                        />
                      </div>
                      {!isLast && (
                        <div className="w-px bg-gray-100 flex-1 min-h-[20px] my-1" />
                      )}
                    </div>
                    <div className={`${isLast ? "" : "pb-4"}`}>
                      <p className="text-[13px] font-bold text-gray-900">
                        {stop}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        {isFirst
                          ? "Titik keberangkatan"
                          : isLast
                            ? "Destinasi utama"
                            : "Pemberhentian"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Max passengers — ticket notch */}
        <div className="bg-white rounded-[20px] border border-black/[0.07] px-4 py-3.5 flex items-center justify-between relative overflow-hidden">
          <div className="absolute top-1/2 -left-[7px] w-[14px] h-[14px] bg-[#f6f7f9] rounded-full -translate-y-1/2" />
          <div className="absolute top-1/2 -right-[7px] w-[14px] h-[14px] bg-[#f6f7f9] rounded-full -translate-y-1/2" />
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[14px] bg-[#e0f2f1] flex items-center justify-center flex-shrink-0">
              <FiUsers className="text-[#008080] text-lg" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                Kapasitas
              </p>
              <p className="text-[14px] font-extrabold text-gray-900 mt-0.5">
                Maksimal Penumpang
              </p>
            </div>
          </div>
          <div className="bg-[#e0f2f1] text-[#008080] text-[11px] font-extrabold px-3 py-1.5 rounded-[10px]">
            {data.maxPassengers} orang
          </div>
        </div>

        {/* Price */}
        {data.price && (
          <div className="bg-white rounded-[20px] border border-black/[0.07] px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                Harga per orang
              </p>
              <p className="text-[22px] font-extrabold text-[#008080] mt-0.5">
                Rp {data.price.toLocaleString("id-ID")}
              </p>
            </div>
          </div>
        )}

        {/* CTA */}
        <button
          onClick={() =>
            navigate("/checkout", {
              state: {
                data,
                type: "Destination",
              },
            })
          }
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
          Pesan Sekarang
        </button>
      </div>
    </div>
  );
};

export default DestinationDetail;
