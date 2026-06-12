// src/Pages/AboutUsPage.jsx
import { FiSun, FiCloud } from "react-icons/fi";
import { GiCastle, GiPegasus, GiMountainRoad } from "react-icons/gi";
import { MdForest } from "react-icons/md";

const AboutUsPage = () => {
  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');

        .fade-up {
          animation: fadeUp 0.7s ease both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .delay-1 { animation-delay: 0.10s; }
        .delay-2 { animation-delay: 0.20s; }
        .delay-3 { animation-delay: 0.30s; }
        .delay-4 { animation-delay: 0.40s; }
        .delay-5 { animation-delay: 0.55s; }

        .hero-bg {
          background: linear-gradient(170deg, #004f4f 0%, #008282 55%, #00b3a4 100%);
        }
        .cloud-shape {
          border-radius: 60% 60% 50% 50% / 40% 40% 60% 60%;
        }
        .contact-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(0,130,130,0.13);
        }
        .contact-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .divider-wave {
          clip-path: ellipse(110% 60% at 50% 100%);
        }
        .tag-pill {
          background: rgba(0,130,130,0.08);
          color: #008282;
          border: 1px solid rgba(0,130,130,0.18);
        }
      `}</style>

      {/* ── HERO ── */}
      <div className="hero-bg relative overflow-hidden px-5 pt-14 pb-20">
        {/* Decorative blobs */}
        <div
          className="absolute -top-10 -right-10 w-52 h-52 opacity-10"
          style={{
            background: "#fff",
            borderRadius: "60% 40% 50% 50% / 40% 60% 40% 60%",
          }}
        />
        <div
          className="absolute bottom-6 -left-8 w-36 h-36 opacity-10"
          style={{
            background: "#fff",
            borderRadius: "40% 60% 60% 40% / 50% 40% 60% 50%",
          }}
        />

        {/* Badge */}
        <div className="fade-up flex justify-center mb-5">
          <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-[11px] font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border border-white/25">
            <span>✦</span> Tentang Kami
          </span>
        </div>

        {/* Title */}
        <div className="fade-up delay-1 text-center">
          <h1
            className="text-white leading-tight mb-2"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 8vw, 2.6rem)",
              fontWeight: 800,
            }}
          >
            Negeri Kahyangan
          </h1>
          <p className="text-white/70 text-sm font-medium tracking-wide">
            Surodadi · Wonolelo · Sawangan · Magelang
          </p>
        </div>

        {/* Stat pills */}
        <div className="fade-up delay-2 flex justify-center gap-3 mt-7 flex-wrap">
          {[
            { icon: <FiSun size={13} />, label: "Wisata Alam" },
            { icon: <GiCastle size={13} />, label: "Arsitektur Kastil" },
            { icon: <FiCloud size={13} />, label: "Di Atas Awan" },
          ].map((item) => (
            <span
              key={item.label}
              className="flex items-center gap-1.5 bg-white/15 text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20"
            >
              {item.icon} {item.label}
            </span>
          ))}
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-white divider-wave" />
      </div>

      {/* ── BODY ── */}
      <div className="px-5 -mt-2 pb-12 max-w-lg mx-auto">
        {/* — Tagline card — */}
        <div
          className="fade-up delay-2 bg-white rounded-3xl border border-gray-100 shadow-sm p-5 mb-5"
          style={{ boxShadow: "0 4px 24px rgba(0,130,130,0.07)" }}
        >
          <p
            className="text-center leading-relaxed text-gray-700"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "1.05rem",
            }}
          >
            "Destinasi wisata tematik yang menghadirkan pengalaman bak{" "}
            <span style={{ color: "#008282" }}>
              negeri dongeng di atas awan.
            </span>
            "
          </p>
        </div>

        {/* — About section — */}
        <div className="fade-up delay-3 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-1 h-6 rounded-full"
              style={{
                background: "linear-gradient(180deg, #008282, #00c2b8)",
              }}
            />
            <h2 className="font-bold text-gray-800 text-base">Siapa Kami</h2>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            Terletak di ketinggian perbukitan{" "}
            <span className="font-semibold text-gray-800">
              Surodadi, Wonolelo, Sawangan – Magelang
            </span>
            , Negeri Kahyangan adalah destinasi wisata tematik yang memadukan
            panorama alam pegunungan, arsitektur megah bernuansa kastil Eropa,
            dan kekayaan budaya lokal.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            Berjarak{" "}
            <span className="font-semibold text-gray-800">31,5 km</span> dari
            pusat Kota Magelang, kawasan ini dulunya dikenal sebagai{" "}
            <span className="font-semibold text-gray-800">
              Wisata Tol Khayangan
            </span>
            , kini hadir lebih megah dengan identitas baru yang lebih ikonik.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed">
            Saat kabut pagi menyelimuti area ini, Negeri Kahyangan benar-benar
            terasa seperti surga di langit — sebuah pengalaman yang tak akan
            terlupakan bagi setiap pengunjung.
          </p>
        </div>

        {/* — Highlights — */}
        <div className="fade-up delay-3 mb-7">
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-1 h-6 rounded-full"
              style={{
                background: "linear-gradient(180deg, #008282, #00c2b8)",
              }}
            />
            <h2 className="font-bold text-gray-800 text-base">Daya Tarik</h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              {
                icon: <GiCastle size={22} className="text-[#008282]" />,
                title: "Kastil Eropa",
                desc: "Bangunan unik bergaya kerajaan Eropa yang megah",
              },
              {
                icon: <GiPegasus size={22} className="text-[#008282]" />,
                title: "Patung Kuda Putih",
                desc: "Dilengkapi kereta kencana yang mewah dan ikonik",
              },
              {
                icon: <FiCloud size={22} className="text-[#008282]" />,
                title: "Lautan Kabut",
                desc: "Fenomena alam kabut pegunungan yang memukau",
              },
              {
                icon: <MdForest size={22} className="text-[#008282]" />,
                title: "Alam Pegunungan",
                desc: "Panorama hijau perbukitan Magelang yang asri",
              },
            ].map((h) => (
              <div
                key={h.title}
                className="bg-white rounded-2xl p-3.5 border border-gray-100"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
              >
                <span className="text-2xl mb-2 block">{h.icon}</span>
                <p className="font-bold text-gray-800 text-xs mb-1">
                  {h.title}
                </p>
                <p className="text-gray-500 text-[11px] leading-relaxed">
                  {h.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* — Vision strip — */}
        <div
          className="fade-up delay-4 rounded-3xl p-5 mb-7 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #004f4f 0%, #008282 100%)",
          }}
        >
          <div
            className="absolute -right-6 -top-6 w-28 h-28 opacity-10 rounded-full"
            style={{ background: "#fff" }}
          />
          <p className="text-[11px] font-semibold text-white/60 uppercase tracking-widest mb-2">
            Misi Kami
          </p>
          <p className="text-white leading-relaxed text-sm">
            Lebih dari sekadar destinasi wisata, Negeri Kahyangan adalah{" "}
            <span className="font-bold">ruang pengalaman</span> — tempat di mana
            keindahan alam, seni, budaya, dan keramahan masyarakat berpadu
            menciptakan kenangan tak terlupakan.
          </p>
        </div>

        {/* — Kontak — */}
        <div className="fade-up delay-4 mb-2">
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-1 h-6 rounded-full"
              style={{
                background: "linear-gradient(180deg, #008282, #00c2b8)",
              }}
            />
            <h2 className="font-bold text-gray-800 text-base">Hubungi Kami</h2>
          </div>

          <div className="flex flex-col gap-3">
            {/* Phone */}
            <a
              href="tel:+628151071 0464"
              className="contact-card flex items-center gap-3.5 bg-white border border-gray-100 rounded-2xl px-4 py-3.5"
              style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "#e6f7f7" }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#008282"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.09 4.18 2 2 0 0 1 5.07 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L9.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">Telepon</p>
                <p className="text-sm font-bold text-gray-800">
                  +62 815 1071 0464
                </p>
              </div>
              <svg
                className="ml-auto shrink-0"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d1d5db"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </a>

            {/* Email */}
            <a
              href="mailto:negerikahyangan20@gmail.com"
              className="contact-card flex items-center gap-3.5 bg-white border border-gray-100 rounded-2xl px-4 py-3.5"
              style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "#e6f7f7" }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#008282"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="3" />
                  <path d="M2 7l10 7 10-7" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">Email</p>
                <p className="text-sm font-bold text-gray-800 truncate">
                  negerikahyangan20@gmail.com
                </p>
              </div>
              <svg
                className="ml-auto shrink-0"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d1d5db"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </a>

            {/* Alamat */}
            <div
              className="contact-card flex items-center gap-3.5 bg-white border border-gray-100 rounded-2xl px-4 py-3.5"
              style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "#e6f7f7" }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#008282"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21s-8-6.8-8-12a8 8 0 0 1 16 0c0 5.2-8 12-8 12z" />
                  <circle cx="12" cy="9" r="3" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">Alamat</p>
                <p className="text-sm font-bold text-gray-800 leading-snug">
                  Surodadi, Wonolelo, Sawangan,
                  <br />
                  Kabupaten Magelang, Jawa Tengah
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* — Footer note — */}
        <div className="fade-up delay-5 mt-8 text-center">
          <div
            className="w-10 h-1 rounded-full mx-auto mb-3"
            style={{ background: "#008282", opacity: 0.3 }}
          />
          <p className="text-[11px] text-gray-400">
            © {new Date().getFullYear()} Negeri Kahyangan · Magelang, Jawa
            Tengah
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
