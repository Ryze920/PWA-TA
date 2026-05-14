// src/components/Admin/KelolaJelajahi.jsx
import { useState, useEffect } from "react";
import LoadingSpinner from "../Admin/LoadingSpinner";
import { eateriesData } from "../../data/jelajahidata"; // Sesuaikan path

// ── Tag Input (Reusable untuk fitur Tags) ─────────────────────────
const TagsInput = ({ value = [], onChange }) => {
  const [draft, setDraft] = useState("");

  const addTag = () => {
    const tag = draft.trim();
    if (!tag || value.includes(tag)) return;
    onChange([...value, tag]);
    setDraft("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
    if (e.key === "Backspace" && !draft && value.length) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div className="flex flex-wrap gap-2 w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-[#008080]/20 focus-within:border-[#008080] transition-all cursor-text hover:bg-white">
      {value.map((tag, i) => (
        <span
          key={i}
          className="flex items-center gap-1.5 text-[11px] font-bold text-[#008080] bg-[#e0f2f1] px-2.5 py-1 rounded-[8px]"
        >
          {tag}
          <button
            type="button"
            onClick={() => onChange(value.filter((_, idx) => idx !== i))}
            className="text-[#008080]/50 hover:text-red-500 leading-none"
          >
            ✕
          </button>
        </span>
      ))}
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        placeholder={value.length === 0 ? "Ketik lalu Enter/Koma..." : ""}
        className="flex-1 min-w-[130px] text-sm font-semibold text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
      />
    </div>
  );
};

// ── Modal Detail ──────────────────────────────────────────────
const ModalDetail = ({ data, onClose }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
    style={{ background: "rgba(0,0,0,0.45)" }}
  >
    <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <img
          src={
            data.image?.jpeg?.md ||
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800"
          }
          alt={data.image?.alt || data.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <button
          onClick={onClose}
          className="absolute top-3 right-3 bg-black/20 backdrop-blur-md text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-black/40 transition"
        >
          ✕
        </button>
        <div className="absolute bottom-4 left-5">
          <span className="text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-[#E88040] text-white">
            {data.category}
          </span>
          <h3 className="text-white font-extrabold text-2xl mt-1.5">
            {data.name}
          </h3>
        </div>
      </div>

      <div className="p-5 space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
            <p className="text-[11px] text-gray-400 font-bold uppercase mb-1">
              Estimasi Harga
            </p>
            <p className="text-sm font-extrabold text-[#007A8C]">
              {data.priceRange || "-"}
            </p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
            <p className="text-[11px] text-gray-400 font-bold uppercase mb-1">
              Rating / Jarak
            </p>
            <p className="text-sm font-extrabold text-gray-800">
              {data.rating ? `⭐ ${data.rating}` : "-"}{" "}
              {data.distance ? `· 📍 ${data.distance}` : ""}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-teal-50/50 p-3 rounded-xl border border-teal-100/50">
          <span className="text-lg">📍</span>
          <div>
            <p className="text-[11px] text-gray-400 font-bold uppercase">
              Alamat Lokasi
            </p>
            <p className="text-sm font-semibold text-gray-700">
              {data.lokasi || "Lokasi belum diatur"}
            </p>
          </div>
        </div>

        {/* Info Kontak & Sosmed */}
        <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 space-y-2">
          <p className="text-[11px] text-gray-400 font-bold uppercase border-b pb-1 mb-2">
            Kontak & Sosmed
          </p>
          <p className="text-xs font-medium text-gray-700">
            <strong className="text-gray-900">WA:</strong> {data.contact || "-"}
          </p>
          <p className="text-xs font-medium text-gray-700">
            <strong className="text-gray-900">IG:</strong>{" "}
            {data.SosialMedia?.Instagram || "-"}
          </p>
          <p className="text-xs font-medium text-gray-700">
            <strong className="text-gray-900">TikTok:</strong>{" "}
            {data.SosialMedia?.tiktok || "-"}
          </p>
        </div>

        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1.5">
            Deskripsi Singkat
          </p>
          <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
            {data.desc || "Belum ada deskripsi."}
          </p>
        </div>

        {data.tags && data.tags.length > 0 && (
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
              Highlight (Tags)
            </p>
            <div className="flex flex-wrap gap-2">
              {data.tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-gray-200 text-gray-600 bg-white shadow-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="px-5 pb-5">
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 transition active:scale-[0.98]"
        >
          Tutup Detail
        </button>
      </div>
    </div>
  </div>
);

// ── Modal Form (Tambah & Edit) ─────────────────────────────
const ModalForm = ({ data, onClose, onSave, isEdit }) => {
  const [form, setForm] = useState(
    data || {
      name: "",
      lokasi: "",
      category: "Cafe",
      priceRange: "",
      contact: "",
      distance: "",
      desc: "",
      tags: [],
      SosialMedia: { Instagram: "", tiktok: "", Facebook: "" },
      image: {
        alt: "Image Baru",
        jpeg: {
          sm: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200",
          md: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
        },
        webp: {
          sm: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200",
        },
      },
    },
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSosmedChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      SosialMedia: { ...prev.SosialMedia, [name]: value },
    }));
  };

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#008080]/20 focus:border-[#008080] transition bg-gray-50 hover:bg-white focus:bg-white";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-50/50">
          <h3 className="font-extrabold text-gray-800 text-lg">
            {isEdit ? "Edit Tempat" : "Tambah Tempat Baru"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center transition"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Nama Tempat
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: Kopi Senja"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Lokasi Detail
              </label>
              <input
                type="text"
                name="lokasi"
                value={form.lokasi || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: Jl. Raya Khayangan No. 1"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Kategori
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Cafe">Cafe</option>
                <option value="Kuliner Lokal">Kuliner Lokal</option>
                <option value="Dessert">Dessert</option>
                <option value="Resto">Resto</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Estimasi Harga
              </label>
              <input
                type="text"
                name="priceRange"
                value={form.priceRange || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: 15k - 45k"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Nomor WA
              </label>
              <input
                type="text"
                name="contact"
                value={form.contact || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: 08123..."
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Instagram
              </label>
              <input
                type="text"
                name="Instagram"
                value={form.SosialMedia?.Instagram || ""}
                onChange={handleSosmedChange}
                className={inputClass}
                placeholder="Cth: @kopisenja"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Tags (Ketik lalu enter)
              </label>
              <TagsInput
                value={form.tags}
                onChange={(newTags) =>
                  setForm((prev) => ({ ...prev, tags: newTags }))
                }
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Deskripsi
              </label>
              <textarea
                name="desc"
                rows={3}
                value={form.desc || ""}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                placeholder="Jelaskan detail tempat ini..."
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-6 py-5 border-t bg-gray-50/80">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-500 hover:bg-white transition active:scale-[0.98]"
          >
            Batal
          </button>
          <button
            onClick={() => onSave(form, isEdit)}
            className="flex-1 py-3 rounded-xl text-sm font-bold text-white bg-[#007A8C] transition active:scale-[0.98] shadow-lg shadow-[#007A8C]/20"
          >
            {isEdit ? "Simpan Perubahan" : "Tambahkan Tempat"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Badge Kategori ─────────────────────────────────────────────
const CategoryBadge = ({ category }) => {
  const styles = {
    Cafe: { bg: "#FEF3E2", color: "#E88040" },
    "Kuliner Lokal": { bg: "#E0F7F5", color: "#007A8C" },
    Dessert: { bg: "#FCE7F3", color: "#9333EA" },
  };
  const s = styles[category] ?? { bg: "#F3F4F6", color: "#6B7280" };
  return (
    <span
      className="text-[10px] font-extrabold px-2.5 py-1 rounded-lg border uppercase tracking-wider"
      style={{ background: s.bg, color: s.color, borderColor: `${s.color}20` }}
    >
      {category}
    </span>
  );
};

// ── Komponen Utama ─────────────────────────────────────────────
const KelolaJelajahi = () => {
  const [jelajah, setJelajah] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [modalDetail, setModalDetail] = useState(null);
  const [modalForm, setModalForm] = useState({
    isOpen: false,
    data: null,
    isEdit: false,
  });

  const [toast, setToast] = useState(null);
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    setTimeout(() => {
      setJelajah(eateriesData); // Menggunakan data yang diimport
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleSaveForm = (formData, isEdit) => {
    if (isEdit) {
      setJelajah((prev) =>
        prev.map((j) => (j.id === formData.id ? formData : j)),
      );
      showToast(`"${formData.name}" berhasil diperbarui`);
    } else {
      const newData = { ...formData, id: Date.now() };
      setJelajah((prev) => [newData, ...prev]);
      showToast(`"${formData.name}" berhasil ditambahkan`);
    }
    setModalForm({ isOpen: false, data: null, isEdit: false });
  };

  const handleHapus = (id, name) => {
    if (window.confirm(`Yakin ingin menghapus ${name} secara permanen?`)) {
      setJelajah((prev) => prev.filter((j) => j.id !== id));
      showToast("Data berhasil dihapus", "error");
    }
  };

  const filtered = jelajah.filter(
    (j) =>
      j.name.toLowerCase().includes(search.toLowerCase()) ||
      j.category.toLowerCase().includes(search.toLowerCase()),
  );

  if (isLoading) return <LoadingSpinner text="Memuat Data Jelajah UMKM..." />;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-screen">
      {/* Toast */}
      {toast && (
        <div
          className="fixed top-5 right-5 z-[60] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-bold animate-[slideIn_0.3s_ease-out]"
          style={{ background: toast.type === "error" ? "#DC2626" : "#007A8C" }}
        >
          <span>{toast.type === "error" ? "🗑️" : "✅"}</span> {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="px-6 pt-8 pb-5 border-b border-gray-100 bg-gray-50/30 rounded-t-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">
              Manajemen Jelajahi
            </h2>
            <p className="text-sm font-medium text-gray-500 mt-1">
              Kelola {jelajah.length} tempat kuliner & UMKM
            </p>
          </div>
          <div className="flex gap-3 items-center w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
              <input
                type="text"
                placeholder="Cari tempat/kategori..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-56 pl-10 pr-4 py-2.5 text-sm font-medium bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#007A8C]/20 focus:border-[#007A8C]"
              />
            </div>
            <button
              onClick={() =>
                setModalForm({ isOpen: true, data: null, isEdit: false })
              }
              className="text-white px-5 py-2.5 rounded-xl text-sm font-bold bg-[#007A8C] hover:brightness-95 transition-all shadow-lg shadow-[#007A8C]/20 whitespace-nowrap"
            >
              + Tambah Tempat
            </button>
          </div>
        </div>
      </div>

      {/* Tabel */}
      <div className="p-6">
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-lg font-bold text-gray-800">
              Tidak ada tempat ditemukan
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {[
                    "Info Tempat",
                    "Kontak / Sosmed",
                    "Harga & Kategori",
                    "Aksi",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-4 text-[11px] font-extrabold text-gray-500 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((j) => (
                  <tr
                    key={j.id}
                    className="hover:bg-teal-50/30 transition-colors bg-white"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={
                            j.image?.jpeg?.sm ||
                            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=100"
                          }
                          alt="thumb"
                          className="w-12 h-12 rounded-xl object-cover shadow-sm border border-gray-100"
                        />
                        <div>
                          <p className="font-bold text-gray-900 text-sm">
                            {j.name}
                          </p>
                          <div className="flex gap-1 mt-1">
                            {j.tags?.slice(0, 2).map((tag, idx) => (
                              <span
                                key={idx}
                                className="text-[9px] bg-gray-100 text-gray-500 font-bold px-1.5 py-0.5 rounded-md"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-xs font-semibold text-gray-700 mb-1">
                        <span className="text-[#007A8C]">WA:</span>{" "}
                        {j.contact || "-"}
                      </p>
                      <p className="text-xs font-semibold text-gray-700">
                        <span className="text-pink-500">IG:</span>{" "}
                        {j.SosialMedia?.Instagram || "-"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="mb-1.5">
                        <CategoryBadge category={j.category} />
                      </div>
                      <p className="text-xs font-bold text-gray-500">
                        Est: {j.priceRange}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setModalDetail(j)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-[#007A8C] hover:bg-[#007A8C10]"
                        >
                          👁
                        </button>
                        <button
                          onClick={() =>
                            setModalForm({
                              isOpen: true,
                              data: j,
                              isEdit: true,
                            })
                          }
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-[#E88040] hover:bg-[#E8804010]"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleHapus(j.id, j.name)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50"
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

      {modalDetail && (
        <ModalDetail data={modalDetail} onClose={() => setModalDetail(null)} />
      )}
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

export default KelolaJelajahi;
