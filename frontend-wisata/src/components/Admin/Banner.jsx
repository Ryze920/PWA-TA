// src/components/Admin/Banner.jsx

import { useEffect, useState } from "react";
import LoadingSpinner from "../Admin/LoadingSpinner";
import { bannerApi } from "../../services/bannerApi";
import { uploadApi } from "../../services/uploadApi";
import { assetUrl } from "../../utils/assetUrl";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1589309736404-2e142a2acdf0?w=800";

const getImageUrl = (image, size = "md") => {
  const url = image?.jpeg?.[size] || image?.webp?.[size];

  if (!url) return FALLBACK_IMAGE;

  return assetUrl(url);
};

const getStatusLabel = (banner) => {
  if (banner.status) return banner.status;
  return banner.isActive === false ? "Disembunyikan" : "Ditampilkan";
};

const buildBannerPayload = (formData) => {
  const status = formData.status || "Ditampilkan";

  return {
    type: "banner",
    title: formData.title,
    location: formData.location,
    description: formData.description,
    date: formData.date,
    startTime: formData.startTime,
    endTime: formData.endTime,
    duration: formData.duration,
    price: Number(formData.price || 0),
    facilities: formData.facilities || [],
    image: formData.image || null,
    isActive: status === "Ditampilkan",
  };
};

// ─── TAG INPUT ───────────────────────────────────────────────
const FacilityTagInput = ({ value = [], onChange }) => {
  const [draft, setDraft] = useState("");

  const addTag = () => {
    const tag = draft.trim();

    if (!tag || value.includes(tag)) return;

    onChange([...value, tag]);
    setDraft("");
  };

  const removeTag = (idx) => {
    onChange(value.filter((_, i) => i !== idx));
  };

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
      className="flex flex-wrap gap-2 w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-[#007A8C]/20 focus-within:border-[#007A8C] transition-all cursor-text hover:bg-white"
      onClick={() => document.getElementById("fac-draft-banner")?.focus()}
    >
      {value.map((tag, i) => (
        <span
          key={i}
          className="flex items-center gap-1.5 text-[11px] font-bold text-[#007A8C] bg-[#e0f2f1] px-2.5 py-1 rounded-[8px]"
        >
          {tag}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              removeTag(i);
            }}
            className="text-[#007A8C]/50 hover:text-red-500 transition-colors leading-none"
          >
            ✕
          </button>
        </span>
      ))}

      <input
        id="fac-draft-banner"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
        placeholder={value.length === 0 ? "Ketik lalu Enter/Koma..." : ""}
        className="flex-1 min-w-[150px] text-sm font-semibold text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
      />
    </div>
  );
};

// ─── MODAL DETAIL ────────────────────────────────────────────
const ModalDetail = ({ data, onClose }) => {
  const status = getStatusLabel(data);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
        <div className="relative h-56 overflow-hidden">
          <img
            src={getImageUrl(data.image, "lg")}
            alt={data.image?.alt || data.title || "Banner"}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-black/20 backdrop-blur-md text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-black/40 transition"
          >
            ✕
          </button>

          <div className="absolute bottom-4 left-5">
            <span
              className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                status === "Disembunyikan"
                  ? "bg-gray-500 text-white"
                  : "bg-[#007A8C] text-white"
              }`}
            >
              {status}
            </span>

            <h3 className="text-white font-extrabold text-2xl mt-2">
              {data.title}
            </h3>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <p className="text-[11px] text-gray-400 font-bold uppercase mb-1">
                Jadwal Event
              </p>

              <p className="text-sm font-extrabold text-gray-800">
                {data.date || "-"}
              </p>

              <p className="text-xs font-semibold text-[#E88040] mt-0.5">
                ⏱ {data.startTime || "-"} - {data.endTime || "-"}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <p className="text-[11px] text-gray-400 font-bold uppercase mb-1">
                Harga & Durasi
              </p>

              <p className="text-sm font-extrabold text-[#007A8C]">
                Rp {Number(data.price || 0).toLocaleString("id-ID")}
              </p>

              <p className="text-xs font-semibold text-gray-600 mt-0.5">
                {data.duration || "-"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-teal-50/50 p-3 rounded-xl border border-teal-100/50">
            <span className="text-lg">📍</span>

            <div>
              <p className="text-[11px] text-gray-400 font-bold uppercase">
                Lokasi Event
              </p>

              <p className="text-sm font-semibold text-gray-700">
                {data.location || "-"}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1.5">
              Deskripsi Event
            </p>

            <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
              {data.description || "Belum ada deskripsi."}
            </p>
          </div>

          {data.facilities?.length > 0 && (
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                Highlight Event
              </p>

              <div className="flex flex-wrap gap-2">
                {data.facilities.map((fac, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-gray-200 text-gray-600 bg-white shadow-sm"
                  >
                    ✓ {fac}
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
};

// ─── MODAL FORM ──────────────────────────────────────────────
const ModalForm = ({ data, onClose, onSave, isEdit, isSubmitting }) => {
  const [form, setForm] = useState(
    data
      ? {
          ...data,
          status: getStatusLabel(data),
          imageFile: null,
          imagePreview: null,
        }
      : {
          title: "",
          location: "",
          description: "",
          date: "",
          startTime: "",
          endTime: "",
          duration: "",
          price: "",
          status: "Ditampilkan",
          facilities: [],
          image: null,
          imageFile: null,
          imagePreview: null,
          isActive: true,
        },
  );

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#007A8C]/20 focus:border-[#007A8C] transition bg-gray-50 hover:bg-white focus:bg-white";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "price" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("File harus berupa gambar.");
      return;
    }

    const maxSize = 10 * 1024 * 1024;

    if (file.size > maxSize) {
      alert("Ukuran gambar terlalu besar. Maksimal 10 MB.");
      return;
    }

    setForm((prev) => ({
      ...prev,
      imageFile: file,
      imagePreview: URL.createObjectURL(file),
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-50/50">
          <h3 className="font-extrabold text-gray-800 text-lg">
            {isEdit ? "Edit Banner Event" : "Tambah Banner Baru"}
          </h3>

          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="text-gray-400 hover:bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center transition disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Foto */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Foto Banner
              </label>

              <div className="flex items-center gap-4">
                <div className="w-28 h-20 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 flex items-center justify-center">
                  {form.imagePreview ? (
                    <img
                      src={form.imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : form.image ? (
                    <img
                      src={getImageUrl(form.image, "sm")}
                      alt={form.image?.alt || "Preview"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[11px] text-gray-400 text-center px-2">
                      Belum ada foto
                    </span>
                  )}
                </div>

                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-[#e0f2f1] file:text-[#008080] hover:file:bg-[#c8ebe8]"
                  />

                  <p className="text-[10px] text-gray-400 mt-1">
                    Format JPG/PNG/WebP. Gambar akan diupload saat data
                    disimpan.
                  </p>
                </div>
              </div>
            </div>

            {/* Judul */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Judul Event
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: Wisata Jeep Malam"
              />
            </div>

            {/* Lokasi */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Lokasi
              </label>

              <input
                type="text"
                name="location"
                value={form.location || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: Negeri Khayangan"
              />
            </div>

            {/* Tanggal */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Tanggal Event
              </label>

              <input
                type="text"
                name="date"
                value={form.date || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: Kamis, 30 Nov 2026"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Status Tampil
              </label>

              <select
                name="status"
                value={form.status || "Ditampilkan"}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Ditampilkan">Ditampilkan</option>
                <option value="Disembunyikan">Disembunyikan</option>
              </select>
            </div>

            {/* Jam */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Jam Mulai
              </label>

              <input
                type="time"
                name="startTime"
                value={form.startTime || ""}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Jam Selesai
              </label>

              <input
                type="time"
                name="endTime"
                value={form.endTime || ""}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Harga */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Harga Tiket (Rp)
              </label>

              <input
                type="number"
                name="price"
                value={form.price || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: 50000"
              />
            </div>

            {/* Durasi */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Durasi Total
              </label>

              <input
                type="text"
                name="duration"
                value={form.duration || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: 3 jam 30 mnt"
              />
            </div>

            {/* Highlight */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Highlight Event
              </label>

              <FacilityTagInput
                value={form.facilities || []}
                onChange={(newTags) =>
                  setForm((prev) => ({ ...prev, facilities: newTags }))
                }
              />
            </div>

            {/* Deskripsi */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Deskripsi Event
              </label>

              <textarea
                name="description"
                rows={3}
                value={form.description || ""}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                placeholder="Ceritakan keseruan event ini..."
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-6 py-5 border-t bg-gray-50/80">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-500 hover:bg-white transition active:scale-[0.98] disabled:opacity-50"
          >
            Batal
          </button>

          <button
            onClick={() => onSave(form, isEdit)}
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl text-sm font-bold text-white bg-[#007A8C] transition active:scale-[0.98] shadow-lg shadow-[#007A8C]/20 disabled:opacity-50"
          >
            {isSubmitting
              ? "Menyimpan..."
              : isEdit
                ? "Simpan Perubahan"
                : "Tambahkan Banner"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── MODAL HAPUS ─────────────────────────────────────────────
const ModalHapus = ({ data, onClose, onConfirm, isSubmitting }) => (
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

      <h3 className="font-extrabold text-gray-900 text-xl">Hapus Banner?</h3>

      <p className="text-sm text-gray-500 mt-2 mb-8 leading-relaxed">
        <span className="font-bold text-gray-800">"{data.title}"</span> akan
        dihapus secara permanen.
      </p>

      <div className="flex gap-3">
        <button
          onClick={onClose}
          disabled={isSubmitting}
          className="flex-1 py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 transition active:scale-[0.98] disabled:opacity-50"
        >
          Batal
        </button>

        <button
          onClick={() => onConfirm(data.id)}
          disabled={isSubmitting}
          className="flex-1 py-3 rounded-xl text-sm font-bold text-white bg-[#DC2626] transition active:scale-[0.98] shadow-lg shadow-red-500/20 disabled:opacity-50"
        >
          {isSubmitting ? "Menghapus..." : "Ya, Hapus"}
        </button>
      </div>
    </div>
  </div>
);

// ─── KOMPONEN UTAMA ──────────────────────────────────────────
const Banner = () => {
  const [banners, setBanners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [search, setSearch] = useState("");

  const [modalDetail, setModalDetail] = useState(null);
  const [modalForm, setModalForm] = useState({
    isOpen: false,
    data: null,
    isEdit: false,
  });
  const [modalHapus, setModalHapus] = useState(null);

  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchBanners = async () => {
    try {
      setIsLoading(true);

      const data = await bannerApi.getAll();

      setBanners(data);
    } catch (error) {
      console.error("Gagal mengambil data banner:", error);

      showToast(
        error.response?.data?.message || "Gagal mengambil data banner",
        "error",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleSaveForm = async (formData, isEdit) => {
    try {
      if (!formData.title || !formData.location) {
        showToast("Judul dan lokasi wajib diisi", "error");
        return;
      }

      if (!formData.description) {
        showToast("Deskripsi wajib diisi", "error");
        return;
      }

      setIsSubmitting(true);

      let imageData = formData.image || null;

      if (formData.imageFile) {
        imageData = await uploadApi.uploadImage("banners", formData.imageFile);
      }

      const payload = buildBannerPayload({
        ...formData,
        image: imageData,
      });

      if (isEdit) {
        const updated = await bannerApi.update(formData.id, payload);

        setBanners((prev) =>
          prev.map((b) => (b.id === formData.id ? updated : b)),
        );

        showToast(`Banner "${updated.title}" berhasil diperbarui`);
      } else {
        const created = await bannerApi.create(payload);

        setBanners((prev) => [created, ...prev]);

        showToast(`Banner "${created.title}" berhasil ditambahkan`);
      }

      setModalForm({ isOpen: false, data: null, isEdit: false });
    } catch (error) {
      console.error("Gagal menyimpan banner:", error);

      showToast(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Gagal menyimpan banner",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleHapus = async (id) => {
    try {
      setIsSubmitting(true);

      await bannerApi.delete(id);

      setBanners((prev) => prev.filter((b) => b.id !== id));
      setModalHapus(null);

      showToast("Banner berhasil dihapus", "error");
    } catch (error) {
      console.error("Gagal menghapus banner:", error);

      showToast(
        error.response?.data?.message || "Gagal menghapus banner",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = banners.filter((b) => {
    const keyword = search.toLowerCase();

    return (
      (b.title || "").toLowerCase().includes(keyword) ||
      (b.location || "").toLowerCase().includes(keyword)
    );
  });

  if (isLoading) return <LoadingSpinner text="Memuat Data Banner..." />;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-screen">
      {toast && (
        <div
          className="fixed top-5 right-5 z-[60] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-bold animate-[slideIn_0.3s_ease-out]"
          style={{
            background: toast.type === "error" ? "#DC2626" : "#007A8C",
          }}
        >
          <span>{toast.type === "error" ? "⚠️" : "✅"}</span> {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="px-6 pt-8 pb-5 border-b border-gray-100 bg-gray-50/30 rounded-t-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">
              Manajemen Banner
            </h2>

            <p className="text-sm font-medium text-gray-500 mt-1">
              Kelola {banners.length} banner promosi dan event
            </p>
          </div>

          <div className="flex gap-3 items-center w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>

              <input
                type="text"
                placeholder="Cari banner..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-56 pl-10 pr-4 py-2.5 text-sm font-medium bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:border-transparent transition-all"
                style={{ "--tw-ring-color": "#007A8C40" }}
              />
            </div>

            <button
              onClick={() =>
                setModalForm({ isOpen: true, data: null, isEdit: false })
              }
              className="text-white px-5 py-2.5 rounded-xl text-sm font-bold bg-[#007A8C] hover:brightness-95 transition-all shadow-lg shadow-[#007A8C]/20 whitespace-nowrap"
            >
              + Tambah Banner
            </button>
          </div>
        </div>
      </div>

      {/* Banner Grid */}
      <div className="p-6">
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-lg font-bold text-gray-800">
              Tidak ada banner ditemukan
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((b) => {
              const status = getStatusLabel(b);

              return (
                <div
                  key={b.id}
                  className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:shadow-[#007A8C]/10 transition-all duration-300 group"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={getImageUrl(b.image, "md")}
                      alt={b.image?.alt || b.title || "Banner"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-md border border-white/20 ${
                          status === "Disembunyikan"
                            ? "bg-black/50 text-white"
                            : "bg-[#007A8C]/90 text-white"
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4">
                      <p className="text-xs font-semibold text-yellow-400 mb-0.5">
                        🗓 {b.date || "TBA"}
                      </p>

                      <h3 className="font-extrabold text-white text-lg truncate">
                        {b.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          Harga Tiket
                        </p>

                        <p className="text-sm font-black text-[#007A8C]">
                          Rp {Number(b.price || 0).toLocaleString("id-ID")}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          Waktu
                        </p>

                        <p className="text-sm font-bold text-gray-700">
                          {b.startTime || "-"} - {b.endTime || "-"}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => setModalDetail(b)}
                        className="flex-1 py-2 rounded-xl text-xs font-bold bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-[#007A8C] transition-colors"
                      >
                        👁 Detail
                      </button>

                      <button
                        onClick={() =>
                          setModalForm({
                            isOpen: true,
                            data: b,
                            isEdit: true,
                          })
                        }
                        className="flex-1 py-2 rounded-xl text-xs font-bold bg-gray-50 text-gray-600 hover:bg-orange-50 hover:text-[#E88040] transition-colors"
                      >
                        ✏️ Edit
                      </button>

                      <button
                        onClick={() => setModalHapus(b)}
                        className="w-10 flex-shrink-0 flex items-center justify-center rounded-xl bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {filtered.length > 0 && (
          <p className="text-[11px] font-bold text-gray-400 mt-5 text-right uppercase tracking-wider">
            Menampilkan {filtered.length} dari {banners.length} banner
          </p>
        )}
      </div>

      {modalDetail && (
        <ModalDetail data={modalDetail} onClose={() => setModalDetail(null)} />
      )}

      {modalForm.isOpen && (
        <ModalForm
          isEdit={modalForm.isEdit}
          data={modalForm.data}
          isSubmitting={isSubmitting}
          onClose={() =>
            setModalForm({ isOpen: false, data: null, isEdit: false })
          }
          onSave={handleSaveForm}
        />
      )}

      {modalHapus && (
        <ModalHapus
          data={modalHapus}
          isSubmitting={isSubmitting}
          onClose={() => setModalHapus(null)}
          onConfirm={handleHapus}
        />
      )}
    </div>
  );
};

export default Banner;
