// src/Pages/AboutUsPage.jsx
import {
  FiSun,
  FiCloud,
  FiImage,
  FiBriefcase,
  FiFileText,
  FiUsers,
  FiClock,
  FiTag,
  FiCheckCircle,
} from "react-icons/fi";
import { GiCastle, GiPegasus } from "react-icons/gi";
import { MdForest } from "react-icons/md";
import ResponsiveImage from "../components/services/ResponsiveImage";

// --- IMPORT ASSETS GAMBAR ---
import AboutUs2 from "../assets/LautanAwan.webp";
import AboutUs1 from "../assets/Kastil.webp";
import AboutUs3 from "../assets/AboutUs2.webp";
import AboutUs4 from "../assets/AboutUs3.webp";

// --- DATA DUMMY UNTUK STRUKTUR RESPONSIVE IMAGE ---
const galleryData = [
  {
    id: 1,
    title: "Benteng Kahyangan",
    image: AboutUs1,
    span: "col-span-2 h-40 md:h-48",
  },
  {
    id: 2,
    title: "Lautan Awan",
    image: AboutUs2,
    span: "col-span-1 h-72 md:h-80 row-span-2",
  },

  {
    id: 4,
    title: "Skybridge",
    image: AboutUs4,

    span: "col-span-3 md:col-span-2 h-44 md:h-40",
  },
];

// --- PROFIL USAHA ---
const businessProfile = {
  namaUsaha: "Wisata Negeri Kahyangan",
  desaPengelola: "Pemerintah Desa Wonolelo",
  tahunBerdiri: "2022",
  penanggungJawab: "Supri",
  kontakPenanggungJawab: "+62 815 1071 0464",
};

// --- DATA DUMMY: PRODUK & LAYANAN ---
// Ganti harga, jam, dan deskripsi sesuai kondisi aktual di lapangan.
const productServices = [
  {
    id: 1,
    title: "Tiket Masuk Wisata",
    price: "Rp 25.000 / orang",
    desc: "Akses masuk ke seluruh area utama Negeri Kahyangan, termasuk spot foto Kastil Eropa dan Lautan Awan.",
  },
  {
    id: 2,
    title: "Destinasi Jeep",
    price: "Rp 500.000 - 1.100.000 / sesi",
    desc: "Rute eksplorasi alam dan destinasi menarik di sekitar Negeri Kahyangan tersedia berbagai kategori mulai dari Short, Medium, dan Long.",
  },

  {
    id: 3,
    title: "Area Parkir",
    price: "Rp 5.000 (motor) / Rp 10.000 (mobil)",
    desc: "Fasilitas parkir kendaraan pengunjung, tersedia area roda dua dan roda empat.",
  },
];

const operationalInfo = {
  jamOperasional: "08.00 – 17.00 WIB (Senin – Minggu)",
  fasilitas: [
    "Toilet umum",
    "Musala",
    "Area parkir",
    "Spot foto",
    "Warung/kios kuliner lokal",
  ],
};

const AboutUsPage = () => {
  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght=400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');

        .fade-up {
          animation: fadeUp 0.7s ease both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .delay-1 { animation-delay: 0.10s; }
        .delay-2 { animation-delay: 0.20s; }
        .delay-3 { animation-delay: 0.20s; }
        .delay-4 { animation-delay: 0.40s; }
        .delay-5 { animation-delay: 0.55s; }

        .hero-bg {
          background: linear-gradient(170deg, #004f4f 0%, #008282 55%, #00b3a4 100%);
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
      `}</style>

      {/* ── HERO ── */}
      <div className="hero-bg relative overflow-hidden px-5 pt-14 pb-20">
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

        <div className="fade-up flex justify-center mb-5">
          <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-[11px] font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full border border-white/25">
            <span>✦</span> Tentang Kami
          </span>
        </div>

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

        <div className="absolute bottom-0 left-0 right-0 h-10 bg-white divider-wave" />
      </div>

      {/* ── BODY ── */}
      <div className="px-5 -mt-2 pb-12 max-w-lg mx-auto">
        {/* Tagline card */}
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

        {/* About section */}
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
        </div>

        {/* Profil Usaha */}
        <div className="fade-up delay-3 mb-7">
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-1 h-6 rounded-full"
              style={{
                background: "linear-gradient(180deg, #008282, #00c2b8)",
              }}
            />
            <h2 className="font-bold text-gray-800 text-base flex items-center gap-2">
              <FiBriefcase className="text-[#008080]" /> Profil Usaha
            </h2>
          </div>

          <div
            className="bg-white rounded-2xl border border-gray-100 p-4"
            style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
          >
            <dl className="divide-y divide-gray-100">
              {[
                ["Nama Usaha", businessProfile.namaUsaha],
                ["Naungan", businessProfile.desaPengelola],
                ["Tahun Berdiri", businessProfile.tahunBerdiri],
                ["Penanggung Jawab", businessProfile.penanggungJawab],
                [
                  "Kontak Penanggung Jawab",
                  businessProfile.kontakPenanggungJawab,
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0"
                >
                  <dt className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                    {label}
                  </dt>
                  <dd className="text-sm text-gray-800 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Produk & Layanan */}
        <div className="fade-up delay-3 mb-7">
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-1 h-6 rounded-full"
              style={{
                background: "linear-gradient(180deg, #008282, #00c2b8)",
              }}
            />
            <h2 className="font-bold text-gray-800 text-base flex items-center gap-2">
              <FiTag className="text-[#008080]" /> Produk &amp; Layanan
            </h2>
          </div>

          <div className="flex flex-col gap-2.5">
            {productServices.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-100 p-4"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
              >
                <div className="flex items-start justify-between gap-3 mb-1">
                  <p className="font-bold text-gray-800 text-sm">
                    {item.title}
                  </p>
                  <span className="shrink-0 text-[11px] font-bold text-white bg-[#008282] px-2.5 py-1 rounded-full">
                    {item.price}
                  </span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Info operasional */}
          <div
            className="mt-3 bg-white rounded-2xl border border-gray-100 p-4"
            style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
          >
            <div className="flex items-center gap-2 mb-2.5">
              <FiClock className="text-[#008282]" size={16} />
              <p className="text-sm font-bold text-gray-800">Jam Operasional</p>
            </div>
            <p className="text-gray-600 text-xs mb-3">
              {operationalInfo.jamOperasional}
            </p>

            <div className="flex items-center gap-2 mb-2.5">
              <FiFileText className="text-[#008282]" size={16} />
              <p className="text-sm font-bold text-gray-800">
                Fasilitas Tersedia
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {operationalInfo.fasilitas.map((f) => (
                <span
                  key={f}
                  className="text-[11px] font-medium text-[#008282] bg-[#e6f7f7] px-2.5 py-1 rounded-full"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Highlights */}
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

        <div className="fade-up delay-3 mb-7">
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-1 h-6 rounded-full"
              style={{
                background: "linear-gradient(180deg, #008282, #00c2b8)",
              }}
            />
            <h2 className="font-bold text-gray-800 text-base flex items-center gap-2">
              <FiImage className="text-[#008080]" /> Galeri Dokumentasi
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 rounded-3xl overflow-hidden bg-gray-50 p-2.5 border border-gray-100 shadow-inner">
            {galleryData.map((item) => (
              <div
                key={item.id}
                className={`${item.span} rounded-2xl overflow-hidden relative group cursor-pointer border border-white/50 shadow-sm transition-all duration-300`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

                <ResponsiveImage
                  imageSet={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <span className="absolute bottom-3 left-3 z-20 text-[10px] md:text-xs font-bold text-white tracking-wide bg-black/30 backdrop-blur-xs px-2.5 py-1 rounded-xl border border-white/10 shadow-sm">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Vision strip */}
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

        {/* Kontak */}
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
            <a
              href="https://wa.me/6281510710464"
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

        {/* Footer note */}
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
