import { useState } from "react";
import {
  FiInstagram,
  FiMail,
  FiSend,
  FiUser,
  FiPhone,
  FiMessageSquare,
  FiArrowUpRight,
  FiCheck,
} from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";

const CATEGORIES = ["Pengaduan", "Saran", "Pertanyaan", "Kerja Sama"];

const CONTACTS = [
  {
    key: "instagram",
    label: "Instagram",
    value: "@negeri_kahyangan",
    href: "https://www.instagram.com/negeri_kahyangan?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    icon: FiInstagram,
  },
  {
    key: "tiktok",
    label: "TikTok",
    value: "@Negeri_kahyangan",
    href: "https://www.tiktok.com/@negeri_kahyangan?is_from_webapp=1&sender_device=pc",
    icon: FaTiktok,
  },
  {
    key: "email",
    label: "Email",
    value: "negerikahyangan20@gmail.com",
    href: "mailto:negerikahyangan20@gmail.com",
    icon: FiMail,
  },
];

const ContactUsPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    category: "Pengaduan",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCategory = (category) => {
    setForm({ ...form, category });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const body = `Halo Admin Negeri Kahyangan,

Saya ingin menyampaikan pesan berikut.

==================================

Nama      : ${form.name}
Email     : ${form.email}
No HP     : ${form.phone}
Kategori  : ${form.category}

----------------------------------

${form.message}

==================================

Pesan ini dikirim melalui halaman Contact Us
Aplikasi WisataKu Negeri Kahyangan.`;

    const subject = form.subject || `[${form.category}] Contact Us`;

    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=negerikahyangan20@gmail.com` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, "_blank");
  };

  return (
    <div
      className="min-h-screen bg-[#f6f7f9] md:pl-[220px]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Hero */}
      <div className="bg-[#008080] text-white px-6 sm:px-10 pt-14 pb-16 sm:pb-20 rounded-b-[32px]">
        <div className="max-w-4xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/60">
            Pusat Bantuan
          </p>
          <h1 className="text-[28px] sm:text-[34px] font-extrabold mt-2 leading-tight">
            Ada yang bisa
            <br className="sm:hidden" /> kami bantu?
          </h1>
          <p className="text-white/70 text-[14px] mt-3 max-w-md">
            Sampaikan pertanyaan, saran, atau pengaduan Anda. Tim kami akan
            merespons melalui email secepatnya.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 -mt-10 sm:-mt-12 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] gap-5">
          {/* Contact info */}
          <div className="bg-white rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.06)] p-5 h-fit">
            <h2 className="font-extrabold text-[15px] text-gray-800 mb-4">
              Hubungi Kami
            </h2>

            <div className="space-y-2">
              {CONTACTS.map(({ key, label, value, href, icon: Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 p-3 rounded-2xl hover:bg-[#f0f7f6] transition-colors"
                >
                  <div className="w-10 h-10 rounded-[12px] bg-[#e0f2f1] text-[#008080] flex items-center justify-center flex-shrink-0">
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-bold text-gray-800">
                      {label}
                    </p>
                    <p className="text-[11px] text-gray-400 truncate">
                      {value}
                    </p>
                  </div>

                  <FiArrowUpRight
                    size={14}
                    className="text-gray-300 group-hover:text-[#008080] flex-shrink-0 transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.06)] p-5 sm:p-7"
          >
            <h2 className="font-extrabold text-[17px] text-gray-800 mb-1">
              Kirim Pesan
            </h2>
            <p className="text-[12px] text-gray-400 mb-5">
              Isi formulir di bawah, pesan akan dikirim ke email kami.
            </p>

            {/* Kategori — segmented pills */}
            <div className="mb-5">
              <label className="text-[12px] font-bold text-gray-600">
                Kategori
              </label>
              <div className="flex flex-wrap gap-2 mt-2">
                {CATEGORIES.map((cat) => {
                  const active = form.category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategory(cat)}
                      className={`px-3.5 py-2 rounded-full text-[12px] font-bold border transition-colors flex items-center gap-1.5
                        ${
                          active
                            ? "bg-[#008080] border-[#008080] text-white"
                            : "bg-white border-gray-200 text-gray-500 hover:border-[#008080]/40"
                        }`}
                    >
                      {active && <FiCheck size={12} />}
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Nama + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-[12px] font-bold text-gray-600">
                  Nama
                </label>
                <div className="relative mt-1.5">
                  <FiUser
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    name="name"
                    placeholder="Nama lengkap"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full text-[13px] bg-[#f6f7f9] border border-transparent rounded-xl pl-10 pr-3.5 py-3 outline-none focus:bg-white focus:border-[#008080] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[12px] font-bold text-gray-600">
                  Email
                </label>
                <div className="relative mt-1.5">
                  <FiMail
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="nama@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full text-[13px] bg-[#f6f7f9] border border-transparent rounded-xl pl-10 pr-3.5 py-3 outline-none focus:bg-white focus:border-[#008080] transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* HP + Judul */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-[12px] font-bold text-gray-600">
                  Nomor HP
                </label>
                <div className="relative mt-1.5">
                  <FiPhone
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    name="phone"
                    placeholder="08xxxxxxxxxx"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full text-[13px] bg-[#f6f7f9] border border-transparent rounded-xl pl-10 pr-3.5 py-3 outline-none focus:bg-white focus:border-[#008080] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[12px] font-bold text-gray-600">
                  Judul
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Judul singkat pesan"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full text-[13px] bg-[#f6f7f9] border border-transparent rounded-xl px-3.5 py-3 mt-1.5 outline-none focus:bg-white focus:border-[#008080] transition-colors"
                />
              </div>
            </div>

            {/* Pesan */}
            <div className="mb-6">
              <label className="text-[12px] font-bold text-gray-600">
                Pesan
              </label>
              <div className="relative mt-1.5">
                <FiMessageSquare
                  size={16}
                  className="absolute left-3.5 top-3.5 text-gray-400"
                />
                <textarea
                  rows={5}
                  name="message"
                  placeholder="Tuliskan pengaduan atau pesan Anda..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full text-[13px] bg-[#f6f7f9] border border-transparent rounded-xl pl-10 pr-3.5 py-3 outline-none focus:bg-white focus:border-[#008080] transition-colors resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#008080] hover:bg-[#046b6b] text-white rounded-xl py-3.5 text-[13px] font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <FiSend size={15} />
              Kirim Pengaduan
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
