// src/Pages/ProdukLayananPage.jsx
import { useState } from "react";
import {
  FiTag,
  FiCheckCircle,
  FiPhoneCall,
  FiShoppingCart,
  FiMapPin,
  FiSun,
  FiCloud,
  FiImage,
  FiBriefcase,
} from "react-icons/fi";
import { GiCastle } from "react-icons/gi";
import ResponsiveImage from "../components/services/ResponsiveImage";
import {
  categories,
  products,
  businessProfile,
  highlights,
  galleryData,
  contactInfo,
} from "../data/dataProdukLayanan";

/* ─────────────────────────────────────────────
   Small reusable bits — keeps section markup
   consistent instead of re-typing the same
   heading/divider combo everywhere.
───────────────────────────────────────────── */
const SectionHeading = ({ icon: Icon, children, size = "base" }) => (
  <div className="flex items-center gap-2 mb-4">
    <div
      className="w-1 h-6 rounded-full shrink-0"
      style={{ background: "linear-gradient(180deg, #008080, #00b3a4)" }}
    />
    <h2
      className={`font-bold text-gray-800 flex items-center gap-2 ${
        size === "lg" ? "text-lg md:text-xl" : "text-base"
      }`}
      style={
        size === "lg" ? { fontFamily: "'Playfair Display', serif" } : undefined
      }
    >
      {Icon && <Icon className="text-[#008080]" />}
      {children}
    </h2>
  </div>
);

const ProductCard = ({ item, index }) => {
  const BadgeIcon = item.badgeIcon;

  return (
    <div
      className="fade-up bg-white rounded-3xl border border-gray-100 overflow-hidden flex flex-col h-full"
      style={{
        boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        animationDelay: `${0.1 + index * 0.06}s`,
      }}
    >
      {/* Image */}
      <div className="relative h-44 w-full overflow-hidden shrink-0">
        <ResponsiveImage
          imageSet={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />
        <span
          className="absolute top-3 left-3 flex items-center gap-1.5 text-[10px] font-bold text-white px-2.5 py-1.5 rounded-full backdrop-blur-sm"
          style={{ background: "rgba(0,64,64,0.75)" }}
        >
          {BadgeIcon && <BadgeIcon size={12} />} {item.badge}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-gray-800 text-base mb-2 leading-snug">
          {item.title}
        </h3>

        {item.priceLines ? (
          <div className="flex gap-2 mb-3 flex-wrap">
            {item.priceLines.map((p) => (
              <div
                key={p.label}
                className="flex flex-col bg-[#e6f7f6] rounded-xl px-3 py-1.5"
              >
                <span className="text-[9px] font-semibold text-[#008080] uppercase tracking-wide">
                  {p.label}
                </span>
                <span className="text-xs font-bold text-gray-800">
                  {p.value}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <span className="inline-block w-fit text-[11px] font-bold text-white bg-[#008080] px-3 py-1.5 rounded-full mb-3">
            {item.priceLabel}
          </span>
        )}

        <p className="text-gray-500 text-xs leading-relaxed mb-4">
          {item.desc}
        </p>

        <div className="flex flex-col gap-2 mb-5">
          {item.facilities.map((f) => (
            <div key={f} className="flex items-center gap-2">
              <FiCheckCircle className="text-[#008080] shrink-0" size={14} />
              <span className="text-xs text-gray-600">{f}</span>
            </div>
          ))}
        </div>

        <a
          href={item.ctaHref}
          target={item.ctaType === "contact" ? "_blank" : undefined}
          rel={item.ctaType === "contact" ? "noopener noreferrer" : undefined}
          className="mt-auto flex items-center justify-center gap-2 text-xs font-bold text-white py-3 rounded-xl transition-transform active:scale-95 hover:opacity-90"
          style={{ background: "linear-gradient(135deg, #008080, #00a3a3)" }}
        >
          {item.ctaType === "order" ? (
            <FiShoppingCart size={14} />
          ) : (
            <FiPhoneCall size={14} />
          )}
          {item.ctaLabel}
        </a>
      </div>
    </div>
  );
};

const ProdukLayananPage = () => {
  const [activeCategory, setActiveCategory] = useState("semua");

  const filteredProducts =
    activeCategory === "semua"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const filterPills = [
    { id: "semua", label: "Semua", icon: FiTag, iconSize: 14 },
    ...categories,
  ];

  return (
    // md:pl-[220px] clears the desktop sidebar in BottomNav.
    // pb-28 clears the floating mobile bottom-nav bar (only needed <md).
    <main
      className="min-h-screen bg-white md:pl-[220px] pb-28 md:pb-0"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');

        .fade-up { animation: fadeUp 0.7s ease both; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .fade-up { animation: none; }
        }
        .divider-wave { clip-path: ellipse(110% 60% at 50% 100%); }
        .cat-pill { transition: all 0.2s ease; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .contact-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .contact-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(0,128,128,0.13);
        }
      `}</style>

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden px-5 md:px-10 pt-14 pb-20 md:pt-20 md:pb-28"
        style={{
          background:
            "linear-gradient(170deg, #003f3f 0%, #008080 55%, #00b3a4 100%)",
        }}
      >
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
            <FiTag size={12} /> Tentang &amp; Produk Layanan
          </span>
        </div>

        <div className="fade-up text-center">
          <h1
            className="text-white leading-tight mb-2"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 800,
            }}
          >
            Negeri Kahyangan
          </h1>
          <p className="text-white/70 text-sm font-medium tracking-wide max-w-md mx-auto">
            Surodadi · Wonolelo · Sawangan · Magelang — tiket, transportasi
            wisata, hingga event spesial Negeri Kahyangan
          </p>
        </div>

        <div className="fade-up flex justify-center gap-3 mt-7 flex-wrap">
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
      </section>

      {/* ── BODY — single consistent container for the whole page ── */}
      <section className="px-5 md:px-10 -mt-2 pb-16 md:pb-20 max-w-6xl mx-auto">
        {/* ══════════════ TENTANG KAMI ══════════════ */}
        <section
          id="about-section"
          aria-labelledby="about-heading"
          className="mb-14 md:mb-20"
        >
          {/* Tagline quote — full width, sits above the two-column area */}
          <div
            className="fade-up bg-white rounded-3xl border border-gray-100 p-5 md:p-6 mb-8 max-w-3xl mx-auto"
            style={{ boxShadow: "0 4px 24px rgba(0,128,128,0.07)" }}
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
              <span style={{ color: "#008080" }}>
                negeri dongeng di atas awan.
              </span>
              "
            </p>
          </div>

          {/* Narrative + Profil Usaha side by side on desktop, stacked on mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 mb-10">
            <div className="fade-up">
              <SectionHeading>Siapa Kami</SectionHeading>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Terletak di ketinggian perbukitan{" "}
                <span className="font-semibold text-gray-800">
                  Surodadi, Wonolelo, Sawangan – Magelang
                </span>
                , Negeri Kahyangan adalah destinasi wisata tematik yang
                memadukan panorama alam pegunungan, arsitektur megah bernuansa
                kastil Eropa, dan kekayaan budaya lokal.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Berjarak{" "}
                <span className="font-semibold text-gray-800">31,5 km</span>{" "}
                dari pusat Kota Magelang, kawasan ini dulunya dikenal sebagai{" "}
                <span className="font-semibold text-gray-800">
                  Wisata Tol Khayangan
                </span>
                , kini hadir lebih megah dengan identitas baru yang lebih
                ikonik.
              </p>
            </div>

            <aside className="fade-up lg:sticky lg:top-6 self-start">
              <SectionHeading icon={FiBriefcase}>Profil Usaha</SectionHeading>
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
                      <dd className="text-sm text-gray-800 font-medium break-words">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>

          {/* Daya Tarik */}
          <div className="fade-up mb-10">
            <SectionHeading>Daya Tarik</SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {highlights.map((h) => {
                const HIcon = h.icon;
                return (
                  <div
                    key={h.title}
                    className="bg-white rounded-2xl p-4 border border-gray-100 h-full"
                    style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
                  >
                    <HIcon size={h.iconSize} className="text-[#008080] mb-2" />
                    <p className="font-bold text-gray-800 text-xs mb-1">
                      {h.title}
                    </p>
                    <p className="text-gray-500 text-[11px] leading-relaxed">
                      {h.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Galeri Dokumentasi */}
          <div className="fade-up">
            <SectionHeading icon={FiImage}>Galeri Dokumentasi</SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 rounded-3xl overflow-hidden bg-gray-50 p-2.5 border border-gray-100 shadow-inner">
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
        </section>

        {/* ══════════════ PRODUK & LAYANAN ══════════════ */}
        <section
          id="products-section"
          aria-labelledby="products-heading"
          className="fade-up"
        >
          <div className="flex justify-center mb-6">
            <SectionHeading size="lg">Produk &amp; Layanan</SectionHeading>
          </div>

          {/* Filter kategori */}
          <div className="fade-up flex gap-2 overflow-x-auto pb-1 mb-8 -mx-1 px-1 no-scrollbar md:justify-center md:flex-wrap">
            {filterPills.map((c) => {
              const Icon = c.icon;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className={`cat-pill shrink-0 flex items-center gap-1.5 text-xs font-semibold px-5 py-2.5 rounded-full border ${
                    activeCategory === c.id
                      ? "bg-[#008080] text-white border-[#008080]"
                      : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={c.iconSize || 14} /> {c.label}
                </button>
              );
            })}
          </div>

          {/* Grid produk */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6 mb-12">
              {filteredProducts.map((item, i) => (
                <ProductCard item={item} index={i} key={item.id} />
              ))}
            </div>
          ) : (
            <div className="text-center text-sm text-gray-400 py-16 mb-12">
              Belum ada produk pada kategori ini.
            </div>
          )}

          {/* CTA bantuan + Misi Kami, side by side on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-12">
            <div
              className="fade-up rounded-3xl p-6 md:p-7 relative overflow-hidden flex"
              style={{
                background: "linear-gradient(135deg, #003f3f 0%, #008080 100%)",
              }}
            >
              <div
                className="absolute -right-6 -top-6 w-28 h-28 opacity-10 rounded-full"
                style={{ background: "#fff" }}
              />
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <FiMapPin className="text-white" size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold text-base mb-1">
                    Butuh bantuan memilih paket?
                  </p>
                  <p className="text-white/70 text-xs md:text-sm leading-relaxed">
                    Tim kami siap membantu Anda merencanakan kunjungan ke Negeri
                    Kahyangan. Hubungi kami melalui WhatsApp untuk info lebih
                    lanjut.
                  </p>
                  <a
                    href="https://wa.me/6281510710464"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold text-[#003f3f] bg-white px-4 py-2.5 rounded-full hover:bg-opacity-90 transition-colors"
                  >
                    <FiPhoneCall size={13} /> Hubungi via WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div
              className="fade-up rounded-3xl p-6 md:p-7 relative overflow-hidden flex flex-col justify-center"
              style={{
                background: "linear-gradient(135deg, #003f3f 0%, #008080 100%)",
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
                <span className="font-bold">ruang pengalaman</span> — tempat di
                mana keindahan alam, seni, budaya, dan keramahan masyarakat
                berpadu menciptakan kenangan tak terlupakan.
              </p>
            </div>
          </div>

          {/* Hubungi Kami */}
          <section className="fade-up mb-2">
            <SectionHeading>Hubungi Kami</SectionHeading>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {contactInfo.map((c) => {
                const CIcon = c.icon;
                const CardTag = c.href ? "a" : "div";
                const cardProps = c.href
                  ? {
                      href: c.href,
                      ...(c.type === "phone"
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {}),
                    }
                  : {};
                return (
                  <CardTag
                    key={c.type}
                    {...cardProps}
                    className="contact-card flex items-center gap-3.5 bg-white border border-gray-100 rounded-2xl px-4 py-3.5"
                    style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: "#e6f7f6" }}
                    >
                      <CIcon size={18} color="#008080" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-gray-400 font-medium">
                        {c.label}
                      </p>
                      <p className="text-sm font-bold text-gray-800 leading-snug truncate">
                        {c.value}
                      </p>
                    </div>
                    {c.href && (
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
                    )}
                  </CardTag>
                );
              })}
            </div>
          </section>

         
        </section>
      </section>
    </main>
  );
};

export default ProdukLayananPage;
