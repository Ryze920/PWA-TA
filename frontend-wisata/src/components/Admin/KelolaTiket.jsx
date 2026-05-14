import { useState, useEffect } from "react";

// ─── SEED DATA ────────────────────────────────────────────────────────────────
const SEED = [
  {
    id: 1,
    type: "ticket",
    title: "Negri Khayangan A",
    location: "Magelang Jawa Tengah",
    price: 10500,
    facilities: ["Akses Benteng", "Spot Foto Area", "Parkir"],
    description:
      "Negri Khayangan A adalah paket tiket masuk reguler yang memberikan akses ke seluruh area wisata.",
    image: {
      alt: "Negri Khayangan A",
      jpeg: {
        sm: "https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?w=400",
      },
    },
  },
  {
    id: 2,
    type: "ticket",
    title: "Negri Khayangan B",
    location: "Magelang Jawa Tengah",
    price: 5000,
    facilities: ["Akses Benteng", "Spot Foto Area", "Parkir"],
    description:
      "Paket tiket masuk dengan harga terjangkau untuk pelajar dan backpacker.",
    image: {
      alt: "Negri Khayangan B",
      jpeg: {
        sm: "https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=400",
      },
    },
  },
];

// ─── KOMPONEN LUAR: FACILITY TAG INPUT ────────────────────────────────────────
// Dipindah ke luar agar tidak re-render & tidak hilang fokus saat mengetik
const FacilityTagInput = ({ value = [], onChange }) => {
  const [draft, setDraft] = useState("");

  const addTag = () => {
    const tag = draft.trim();
    if (!tag || value.includes(tag)) return;
    onChange([...value, tag]);
    setDraft("");
  };

  const removeTag = (idx) => onChange(value.filter((_, i) => i !== idx));

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
    if (e.key === "Backspace" && !draft && value.length) {
      removeTag(value.length - 1);
    }
  };

  return (
    <div
      className="flex flex-wrap gap-2 w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-[#008080]/20 focus-within:border-[#008080] transition-all cursor-text hover:bg-white"
      onClick={() => document.getElementById("fac-draft")?.focus()}
    >
      {value.map((tag, i) => (
        <span
          key={i}
          className="flex items-center gap-1.5 text-[11px] font-bold text-[#008080] bg-[#e0f2f1] px-2.5 py-1 rounded-[8px]"
        >
          {tag}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              removeTag(i);
            }}
            className="text-[#008080]/50 hover:text-red-500 transition-colors leading-none"
          >
            ✕
          </button>
        </span>
      ))}
      <input
        id="fac-draft"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        placeholder={value.length === 0 ? "Ketik lalu Enter atau koma..." : ""}
        className="flex-1 min-w-[150px] text-sm font-semibold text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
      />
    </div>
  );
};

// ─── MODAL FORM (TAMBAH & EDIT) ───────────────────────────────────────────────
const ModalForm = ({ data, onClose, onSave, isEdit }) => {
  const [form, setForm] = useState(
    data || {
      title: "",
      location: "",
      price: "",
      description: "",
      facilities: [],
      image: {
        alt: "Tiket Baru",
        jpeg: {
          sm: "https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?w=400",
        },
      },
    },
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#008080]/20 focus:border-[#008080] transition bg-gray-50 hover:bg-white focus:bg-white";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
        <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-50/50">
          <div>
            <h3 className="font-extrabold text-gray-800 text-lg">
              {isEdit ? "Edit Tiket" : "Tambah Tiket Baru"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:bg-gray-200 w-8 h-8 rounded-full flex justify-center items-center"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Nama Tiket
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: Tiket Reguler A"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Lokasi
              </label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: Magelang"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Harga (Rp)
              </label>
              <input
                type="number"
                name="price"
                value={form.price || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: 10500"
              />
            </div>

            {/* Input Tag Fasilitas */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Fasilitas Tiket
              </label>
              <FacilityTagInput
                value={form.facilities}
                onChange={(newTags) =>
                  setForm((prev) => ({ ...prev, facilities: newTags }))
                }
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Deskripsi Singkat
              </label>
              <textarea
                name="description"
                rows={3}
                value={form.description}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                placeholder="Jelaskan detail tiket ini..."
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-6 py-5 border-t bg-gray-50/80">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl font-bold border border-gray-200 text-gray-500 hover:bg-white transition active:scale-[0.98]"
          >
            Batal
          </button>
          <button
            onClick={() => onSave(form, isEdit)}
            className="flex-1 py-3 rounded-xl font-bold text-white bg-[#008080] hover:brightness-95 transition active:scale-[0.98]"
          >
            {isEdit ? "Simpan Perubahan" : "Tambahkan Tiket"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── KOMPONEN UTAMA ───────────────────────────────────────────────────────────
const KelolaTiket = () => {
  const [tickets, setTickets] = useState(SEED);
  const [search, setSearch] = useState("");

  // State Modals
  const [modalForm, setModalForm] = useState({
    isOpen: false,
    data: null,
    isEdit: false,
  });
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast({ msg });
    setTimeout(() => setToast(null), 3000);
  };

  const filteredTickets = tickets.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSaveForm = (formData, isEdit) => {
    if (isEdit) {
      setTickets((prev) =>
        prev.map((t) => (t.id === formData.id ? formData : t)),
      );
      showToast(`Tiket "${formData.title}" diperbarui`);
    } else {
      const newTicket = { ...formData, id: Date.now() };
      setTickets((prev) => [newTicket, ...prev]);
      showToast(`Tiket "${formData.title}" ditambahkan`);
    }
    setModalForm({ isOpen: false, data: null, isEdit: false });
  };

  const handleHapus = (id) => {
    if (window.confirm("Yakin ingin menghapus tiket ini?")) {
      setTickets((prev) => prev.filter((t) => t.id !== id));
      showToast("Tiket berhasil dihapus");
    }
  };

  // ─── UI HALAMAN UTAMA ───────────────────────────────────────────────────────
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-screen">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-[60] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-bold bg-[#008080] animate-[slideIn_0.3s_ease-out]">
          ✅ {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="px-6 pt-8 pb-5 border-b border-gray-100 bg-gray-50/30 rounded-t-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">
              Katalog Tiket
            </h2>
            <p className="text-sm font-medium text-gray-500 mt-1">
              Kelola {tickets.length} jenis tiket masuk
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
              <input
                type="text"
                placeholder="Cari tiket..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-56 pl-10 pr-4 py-2.5 text-sm font-medium bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#008080]/20 focus:border-[#008080]"
              />
            </div>
            <button
              onClick={() =>
                setModalForm({ isOpen: true, data: null, isEdit: false })
              }
              className="text-white px-5 py-2.5 rounded-xl text-sm font-bold bg-[#008080] hover:brightness-95 transition-all shadow-lg shadow-[#008080]/20"
            >
              + Tambah Tiket
            </button>
          </div>
        </div>
      </div>

      {/* Table Data */}
      <div className="p-6">
        {filteredTickets.length === 0 ? (
          <div className="text-center py-20 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-lg font-bold text-gray-800">
              Tiket tidak ditemukan
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-5 py-4 text-[11px] font-extrabold text-gray-500 uppercase">
                    Nama Tiket
                  </th>
                  <th className="px-5 py-4 text-[11px] font-extrabold text-gray-500 uppercase">
                    Fasilitas
                  </th>
                  <th className="px-5 py-4 text-[11px] font-extrabold text-gray-500 uppercase">
                    Harga
                  </th>
                  <th className="px-5 py-4 text-[11px] font-extrabold text-gray-500 uppercase text-center">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredTickets.map((t) => (
                  <tr
                    key={t.id}
                    className="hover:bg-teal-50/30 transition-colors bg-white"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={t.image.jpeg.sm}
                          alt="thumb"
                          className="w-12 h-12 rounded-xl object-cover border border-gray-100"
                        />
                        <div>
                          <p className="font-bold text-gray-900 text-sm">
                            {t.title}
                          </p>
                          <p className="text-xs font-medium text-gray-500 mt-0.5">
                            📍 {t.location}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-1.5 flex-wrap w-48">
                        {t.facilities?.slice(0, 2).map((fac, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-1 rounded-lg"
                          >
                            {fac}
                          </span>
                        ))}
                        {t.facilities?.length > 2 && (
                          <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-1 rounded-lg">
                            +{t.facilities.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 font-black text-sm text-[#008080]">
                      Rp {t.price.toLocaleString("id-ID")}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() =>
                            setModalForm({
                              isOpen: true,
                              data: t,
                              isEdit: true,
                            })
                          }
                          className="w-8 h-8 rounded-lg flex justify-center items-center text-gray-400 hover:text-[#E88040] hover:bg-[#E8804010]"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleHapus(t.id)}
                          className="w-8 h-8 rounded-lg flex justify-center items-center text-gray-400 hover:text-red-600 hover:bg-red-50"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Render Modal */}
      {modalForm.isOpen && (
        <ModalForm
          isEdit={modalForm.isEdit}
          data={modalForm.data}
          onClose={() =>
            setModalForm({ isOpen: false, data: null, isEdit: false })
          }
          onSave={handleSaveForm}
        />
      )}
    </div>
  );
};

export default KelolaTiket;
