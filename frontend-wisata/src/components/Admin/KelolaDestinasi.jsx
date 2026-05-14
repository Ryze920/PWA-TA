// src/components/Admin/KelolaDestinasi.jsx
import { useState, useEffect } from "react";
import LoadingSpinner from "../Admin/LoadingSpinner";
import { adDestinations } from "../../data/datahome"; // sesuaikan path

// ── Modal Detail ──────────────────────────────────────────────
const ModalDetail = ({ data, onClose }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
    style={{ background: "rgba(0,0,0,0.45)" }}
  >
    <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
      {/* Header gambar */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={
            data.image?.jpeg?.md ||
            "https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=800"
          }
          alt={data.image?.alt || data.title}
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
          <span
            className="text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider"
            style={{ background: "#E88040", color: "#fff" }}
          >
            {data.category || "Paket"}
          </span>
          <h3 className="text-white font-extrabold text-xl mt-1.5">
            {data.title}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 space-y-5">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              label: "Harga",
              value: `Rp ${data.price?.toLocaleString("id-ID")}`,
              color: "#007A8C",
            },
            { label: "Durasi", value: data.duration || "-" },
            { label: "Penumpang", value: `${data.maxPassengers || 0} Pax` },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100"
            >
              <p className="text-[11px] text-gray-400 font-bold uppercase mb-1">
                {s.label}
              </p>
              <p
                className="text-sm font-extrabold"
                style={{ color: s.color ?? "#1f2937" }}
              >
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Lokasi */}
        <div className="flex items-start gap-3 bg-teal-50/50 p-3 rounded-xl border border-teal-100/50">
          <span className="text-lg">📍</span>
          <div>
            <p className="text-[11px] text-gray-400 font-bold uppercase">
              Lokasi Keberangkatan
            </p>
            <p className="text-sm font-semibold text-gray-700">
              {data.location}
            </p>
          </div>
        </div>

        {/* Deskripsi */}
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1.5">
            Deskripsi
          </p>
          <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
            {data.description || "Belum ada deskripsi."}
          </p>
        </div>

        {/* Rute */}
        {data.route && data.route.length > 0 && (
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
              Jalur Rute
            </p>
            <div className="flex flex-wrap gap-2">
              {data.route.map((r, i) => (
                <div key={i} className="flex items-center gap-1">
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-gray-200 text-gray-600 bg-white shadow-sm">
                    {r}
                  </span>
                  {i < data.route.length - 1 && (
                    <span className="text-gray-300 text-sm">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="px-5 pb-5">
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-800 transition active:scale-[0.98]"
        >
          Tutup Detail
        </button>
      </div>
    </div>
  </div>
);

// ── Modal Form (Bisa untuk Tambah & Edit) ─────────────────────
const ModalForm = ({ data, onClose, onSave, isEdit }) => {
  // Jika sedang Edit, pakai data lama. Jika Tambah, beri nilai default kosong.
  const [form, setForm] = useState(
    data || {
      title: "",
      location: "",
      category: "Short Trip", // Default
      price: "",
      duration: "",
      maxPassengers: "",
      description: "",
      // Berikan struktur image dummy agar tabel tidak error saat render item baru
      image: {
        alt: "Image Baru",
        jpeg: {
          sm: "https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=200",
          md: "https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=800",
        },
        webp: {
          sm: "https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=200",
          md: "https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=800",
        },
      },
    },
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "price" || name === "maxPassengers" ? Number(value) : value,
    }));
  };

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition bg-gray-50 hover:bg-white focus:bg-white";
  const focusStyle = { "--tw-ring-color": "#007A8C" };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-50/50">
          <div>
            <h3 className="font-extrabold text-gray-800 text-lg">
              {isEdit ? "Edit Paket" : "Tambah Paket Baru"}
            </h3>
            {isEdit && (
              <p className="text-[11px] font-semibold text-gray-400 mt-0.5">
                ID #{data.id}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Nama Paket
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className={inputClass}
                style={focusStyle}
                placeholder="Cth: Paket Jeep Eksklusif"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Lokasi
              </label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                className={inputClass}
                style={focusStyle}
                placeholder="Cth: Negeri Khayangan"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Kategori
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
                style={focusStyle}
              >
                <option value="Short Trip">Short Trip</option>
                <option value="Long Trip">Long Trip</option>
                <option value="Sunrise">Sunrise</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Harga (Rp)
              </label>
              <input
                type="number"
                name="price"
                value={form.price || ""}
                onChange={handleChange}
                className={inputClass}
                style={focusStyle}
                placeholder="Cth: 350000"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Durasi
              </label>
              <input
                type="text"
                name="duration"
                value={form.duration || ""}
                onChange={handleChange}
                className={inputClass}
                style={focusStyle}
                placeholder="Cth: 2-3 Jam"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Max Penumpang
              </label>
              <input
                type="number"
                name="maxPassengers"
                value={form.maxPassengers || ""}
                onChange={handleChange}
                className={inputClass}
                style={focusStyle}
                placeholder="Cth: 4"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Deskripsi
              </label>
              <textarea
                name="description"
                rows={3}
                value={form.description || ""}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                style={focusStyle}
                placeholder="Jelaskan detail paket ini..."
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-6 py-5 border-t bg-gray-50/80">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-500 hover:bg-white transition active:scale-[0.98]"
          >
            Batal
          </button>
          <button
            onClick={() => onSave(form, isEdit)}
            className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition active:scale-[0.98] shadow-lg shadow-[#007A8C]/20"
            style={{ background: "#007A8C" }}
          >
            {isEdit ? "Simpan Perubahan" : "Tambahkan Paket"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Modal Konfirmasi Hapus ────────────────────────────────────
const ModalHapus = ({ data, onClose, onConfirm }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
    style={{ background: "rgba(0,0,0,0.45)" }}
  >
    <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl p-8 text-center animate-[fadeIn_0.2s_ease-out]">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner"
        style={{ background: "#FEE2E2" }}
      >
        <span className="text-3xl">🗑️</span>
      </div>
      <h3 className="font-extrabold text-gray-900 text-xl">Hapus Paket?</h3>
      <p className="text-sm text-gray-500 mt-2 mb-8 leading-relaxed">
        <span className="font-bold text-gray-800">"{data.title}"</span> akan
        dihapus secara permanen dan tidak dapat dikembalikan.
      </p>
      <div className="flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 transition active:scale-[0.98]"
        >
          Batal
        </button>
        <button
          onClick={() => onConfirm(data.id)}
          className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition active:scale-[0.98] shadow-lg shadow-red-500/20"
          style={{ background: "#DC2626" }}
        >
          Ya, Hapus
        </button>
      </div>
    </div>
  </div>
);

// ── Badge Kategori ─────────────────────────────────────────────
const CategoryBadge = ({ category }) => {
  const styles = {
    "Short Trip": { bg: "#E0F7F5", color: "#007A8C" },
    "Long Trip": { bg: "#FEF3E2", color: "#E88040" },
    Sunrise: { bg: "#F3E8FF", color: "#7C3AED" },
  };
  const s = styles[category] ?? { bg: "#F3F4F6", color: "#6B7280" };
  return (
    <span
      className="text-[11px] font-bold px-2.5 py-1 rounded-lg border"
      style={{ background: s.bg, color: s.color, borderColor: `${s.color}20` }}
    >
      {category}
    </span>
  );
};

// ── Komponen Utama ─────────────────────────────────────────────
const KelolaDestinasi = () => {
  const [destinasi, setDestinasi] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal state (Sekarang ModalEdit digabung jadi ModalForm)
  const [modalDetail, setModalDetail] = useState(null);
  const [modalForm, setModalForm] = useState({
    isOpen: false,
    data: null,
    isEdit: false,
  });
  const [modalHapus, setModalHapus] = useState(null);

  // Toast notifikasi
  const [toast, setToast] = useState(null);
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    setTimeout(() => {
      setDestinasi(adDestinations);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Handler untuk Simpan (Bisa Tambah, Bisa Edit)
  const handleSaveForm = (formData, isEdit) => {
    if (isEdit) {
      // UPDATE DATA
      setDestinasi((prev) =>
        prev.map((d) => (d.id === formData.id ? formData : d)),
      );
      showToast(`"${formData.title}" berhasil diperbarui`);
    } else {
      // TAMBAH DATA BARU (Beri ID dummy sementara)
      const newData = { ...formData, id: Date.now() };
      setDestinasi((prev) => [newData, ...prev]); // Tambahkan ke paling atas
      showToast(`"${formData.title}" berhasil ditambahkan`);
    }
    setModalForm({ isOpen: false, data: null, isEdit: false });
  };

  const handleHapus = (id) => {
    setDestinasi((prev) => prev.filter((d) => d.id !== id));
    setModalHapus(null);
    showToast("Paket berhasil dihapus", "error");
  };

  const filtered = destinasi.filter(
    (d) =>
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.location.toLowerCase().includes(search.toLowerCase()),
  );

  if (isLoading) return <LoadingSpinner text="Memuat Paket Tour..." />;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-screen">
      {/* Toast */}
      {toast && (
        <div
          className="fixed top-5 right-5 z-[60] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-bold transition-all animate-[slideIn_0.3s_ease-out]"
          style={{ background: toast.type === "error" ? "#DC2626" : "#007A8C" }}
        >
          <span className="text-lg">
            {toast.type === "error" ? "🗑️" : "✅"}
          </span>
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="px-6 pt-8 pb-5 border-b border-gray-100 bg-gray-50/30 rounded-t-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">
              Manajemen Destinasi
            </h2>
            <p className="text-sm font-medium text-gray-500 mt-1">
              Kelola {destinasi.length} paket tour dan perjalanan
            </p>
          </div>
          <div className="flex gap-3 items-center w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:flex-none">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
              <input
                type="text"
                placeholder="Cari paket..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-56 pl-10 pr-4 py-2.5 text-sm font-medium bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:border-transparent transition-all"
                style={{ "--tw-ring-color": "#007A8C40" }}
              />
            </div>
            {/* Tombol Tambah Buka Modal */}
            <button
              onClick={() =>
                setModalForm({ isOpen: true, data: null, isEdit: false })
              }
              className="text-white px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all hover:brightness-95 active:scale-[0.98] shadow-lg shadow-[#007A8C]/20"
              style={{ background: "#007A8C" }}
            >
              + Tambah Paket
            </button>
          </div>
        </div>
      </div>

      {/* Tabel */}
      <div className="p-6">
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm mb-4">
              <span className="text-2xl">🔍</span>
            </div>
            <p className="text-lg font-bold text-gray-800">
              Tidak ada paket ditemukan
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Coba gunakan kata kunci pencarian yang lain.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {["Info Paket", "Kategori", "Harga", "Aksi"].map((h) => (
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
                {filtered.map((d) => (
                  <tr
                    key={d.id}
                    className="hover:bg-teal-50/30 transition-colors group bg-white"
                  >
                    {/* Paket Info */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={
                            d.image?.jpeg?.sm ||
                            "https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=100"
                          }
                          alt={d.image?.alt || "Thumbnail"}
                          className="w-12 h-12 rounded-xl object-cover flex-shrink-0 shadow-sm border border-gray-100"
                        />
                        <div>
                          <p className="font-bold text-gray-900 text-sm">
                            {d.title}
                          </p>
                          <p className="text-xs font-medium text-gray-500 mt-0.5">
                            {d.maxPassengers || 0} pax ·{" "}
                            {d.duration || "Durasi TBA"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Kategori */}
                    <td className="px-5 py-4">
                      <CategoryBadge category={d.category || "Paket"} />
                    </td>

                    {/* Harga */}
                    <td
                      className="px-5 py-4 font-black text-sm"
                      style={{ color: "#007A8C" }}
                    >
                      Rp {d.price?.toLocaleString("id-ID") || 0}
                    </td>

                    {/* Aksi */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setModalDetail(d)}
                          title="Lihat Detail"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-[#007A8C] hover:bg-[#007A8C10] transition-colors"
                        >
                          👁
                        </button>
                        <button
                          onClick={() =>
                            setModalForm({
                              isOpen: true,
                              data: d,
                              isEdit: true,
                            })
                          }
                          title="Edit Paket"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-[#E88040] hover:bg-[#E8804010] transition-colors"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => setModalHapus(d)}
                          title="Hapus Paket"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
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

        {/* Footer info */}
        {filtered.length > 0 && (
          <p className="text-[11px] font-bold text-gray-400 mt-5 text-right uppercase tracking-wider">
            Menampilkan {filtered.length} dari {destinasi.length} paket
          </p>
        )}
      </div>

      {/* ── Render Modals ── */}
      {modalDetail && (
        <ModalDetail data={modalDetail} onClose={() => setModalDetail(null)} />
      )}

      {/* ModalForm dipakai untuk Tambah maupun Edit */}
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

      {modalHapus && (
        <ModalHapus
          data={modalHapus}
          onClose={() => setModalHapus(null)}
          onConfirm={handleHapus}
        />
      )}
    </div>
  );
};

export default KelolaDestinasi;
