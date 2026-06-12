// src/components/Admin/KelolaJelajahi.jsx

import { useState, useEffect } from "react";
import LoadingSpinner from "../Admin/LoadingSpinner";
import { jelajahiApi } from "../../services/jelajahiApi";
import { uploadApi } from "../../services/uploadApi";
import { assetUrl } from "../../utils/assetUrl";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800";

const getImageUrl = (image, size = "md") => {
  const url = image?.jpeg?.[size] || image?.webp?.[size];

  if (!url) return FALLBACK_IMAGE;

  return assetUrl(url);
};

const getSosialMedia = (data) => {
  return data?.sosialMedia || data?.SosialMedia || {};
};

const buildJelajahiPayload = (formData) => {
  return {
    name: formData.name,
    lokasi: formData.lokasi,
    contact: formData.contact || null,
    sosialMedia: {
      Instagram: formData.sosialMedia?.Instagram || "",
      Facebook: formData.sosialMedia?.Facebook || "",
      tiktok: formData.sosialMedia?.tiktok || "",
    },
    category: formData.category,
    rating: formData.rating ? Number(formData.rating) : 0,
    priceRange: formData.priceRange || null,
    distance: formData.distance || null,
    tags: formData.tags || [],
    description: formData.description,
    image: formData.image || null,
    isActive: formData.isActive ?? true,
  };
};

// ── Tag Input ────────────────────────────────────────────────
const TagsInput = ({ value = [], onChange }) => {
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
      className="flex flex-wrap gap-2 w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-[#008080]/20 focus-within:border-[#008080] transition-all cursor-text hover:bg-white"
      onClick={() => document.getElementById("jelajahi-tag-draft")?.focus()}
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
            className="text-[#008080]/50 hover:text-red-500 leading-none"
          >
            ✕
          </button>
        </span>
      ))}

      <input
        id="jelajahi-tag-draft"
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

// ── Modal Detail ─────────────────────────────────────────────
const ModalDetail = ({ data, onClose }) => {
  const sosialMedia = getSosialMedia(data);
  const description = data.description || data.desc || "-";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
        <div className="relative h-48 overflow-hidden">
          <img
            src={getImageUrl(data.image, "md")}
            alt={data.image?.alt || data.name || "Jelajahi"}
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
              {data.category || "Tempat"}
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

          <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 space-y-2">
            <p className="text-[11px] text-gray-400 font-bold uppercase border-b pb-1 mb-2">
              Kontak & Sosmed
            </p>

            <p className="text-xs font-medium text-gray-700">
              <strong className="text-gray-900">WA:</strong>{" "}
              {data.contact || "-"}
            </p>

            <p className="text-xs font-medium text-gray-700">
              <strong className="text-gray-900">IG:</strong>{" "}
              {sosialMedia.Instagram || "-"}
            </p>

            <p className="text-xs font-medium text-gray-700">
              <strong className="text-gray-900">Facebook:</strong>{" "}
              {sosialMedia.Facebook || "-"}
            </p>

            <p className="text-xs font-medium text-gray-700">
              <strong className="text-gray-900">TikTok:</strong>{" "}
              {sosialMedia.tiktok || "-"}
            </p>
          </div>

          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1.5">
              Deskripsi Singkat
            </p>

            <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
              {description}
            </p>
          </div>

          {data.tags?.length > 0 && (
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                Highlight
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
};

// ── Modal Form ───────────────────────────────────────────────
const ModalForm = ({ data, onClose, onSave, isEdit, isSubmitting }) => {
  const oldSosialMedia = getSosialMedia(data);

  const [form, setForm] = useState(
    data
      ? {
          ...data,
          description: data.description || data.desc || "",
          sosialMedia: {
            Instagram: oldSosialMedia.Instagram || "",
            Facebook: oldSosialMedia.Facebook || "",
            tiktok: oldSosialMedia.tiktok || "",
          },
          imageFile: null,
          imagePreview: null,
        }
      : {
          name: "",
          lokasi: "",
          category: "Cafe",
          rating: "",
          priceRange: "",
          contact: "",
          distance: "",
          description: "",
          tags: [],
          sosialMedia: {
            Instagram: "",
            Facebook: "",
            tiktok: "",
          },
          image: null,
          imageFile: null,
          imagePreview: null,
          isActive: true,
        },
  );

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#008080]/20 focus:border-[#008080] transition bg-gray-50 hover:bg-white focus:bg-white";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "rating" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const handleSosmedChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      sosialMedia: {
        ...prev.sosialMedia,
        [name]: value,
      },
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
            {isEdit ? "Edit Tempat" : "Tambah Tempat Baru"}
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
                Foto Tempat
              </label>

              <div className="flex items-center gap-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 flex items-center justify-center">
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

            {/* Nama */}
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

            {/* Lokasi */}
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

            {/* Kategori */}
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
                <option value="HomeStay">HomeStay</option>
                <option value="Resto">Resto</option>
                <option value="Oleh-oleh">Oleh-oleh</option>
              </select>
            </div>

            {/* Harga */}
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

            {/* Rating */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Rating
              </label>

              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                name="rating"
                value={form.rating || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: 4.8"
              />
            </div>

            {/* Distance */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Jarak
              </label>

              <input
                type="text"
                name="distance"
                value={form.distance || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: 1.2 km"
              />
            </div>

            {/* Kontak */}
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
                placeholder="Cth: 081234567890"
              />
            </div>

            {/* Instagram */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Instagram
              </label>

              <input
                type="text"
                name="Instagram"
                value={form.sosialMedia?.Instagram || ""}
                onChange={handleSosmedChange}
                className={inputClass}
                placeholder="Cth: @kopisenja"
              />
            </div>

            {/* Facebook */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Facebook
              </label>

              <input
                type="text"
                name="Facebook"
                value={form.sosialMedia?.Facebook || ""}
                onChange={handleSosmedChange}
                className={inputClass}
                placeholder="Cth: Kopi Senja"
              />
            </div>

            {/* TikTok */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                TikTok
              </label>

              <input
                type="text"
                name="tiktok"
                value={form.sosialMedia?.tiktok || ""}
                onChange={handleSosmedChange}
                className={inputClass}
                placeholder="Cth: @kopisenja"
              />
            </div>

            {/* Tags */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Tags
              </label>

              <TagsInput
                value={form.tags || []}
                onChange={(newTags) =>
                  setForm((prev) => ({ ...prev, tags: newTags }))
                }
              />
            </div>

            {/* Deskripsi */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Deskripsi
              </label>

              <textarea
                name="description"
                rows={3}
                value={form.description || ""}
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
                : "Tambahkan Tempat"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Modal Hapus ──────────────────────────────────────────────
const ModalHapus = ({ data, onClose, onConfirm, isSubmitting }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
    style={{ background: "rgba(0,0,0,0.45)" }}
  >
    <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl p-8 text-center">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
        style={{ background: "#FEE2E2" }}
      >
        <span className="text-3xl">🗑️</span>
      </div>

      <h3 className="font-extrabold text-gray-900 text-xl">Hapus Tempat?</h3>

      <p className="text-sm text-gray-500 mt-2 mb-8 leading-relaxed">
        <span className="font-bold text-gray-800">"{data.name}"</span> akan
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

// ── Badge Kategori ───────────────────────────────────────────
const CategoryBadge = ({ category }) => {
  const styles = {
    Cafe: { bg: "#FEF3E2", color: "#E88040" },
    "Kuliner Lokal": { bg: "#E0F7F5", color: "#007A8C" },
    HomeStay: { bg: "#FCE7F3", color: "#9333EA" },
    Resto: { bg: "#EFF6FF", color: "#2563EB" },
    "Oleh-oleh": { bg: "#F0FDF4", color: "#16A34A" },
  };

  const s = styles[category] ?? { bg: "#F3F4F6", color: "#6B7280" };

  return (
    <span
      className="text-[10px] font-extrabold px-2.5 py-1 rounded-lg border uppercase tracking-wider"
      style={{
        background: s.bg,
        color: s.color,
        borderColor: `${s.color}20`,
      }}
    >
      {category || "Kategori"}
    </span>
  );
};

// ── Komponen Utama ───────────────────────────────────────────
const KelolaJelajahi = () => {
  const [jelajah, setJelajah] = useState([]);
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

  const fetchJelajahi = async () => {
    try {
      setIsLoading(true);

      const data = await jelajahiApi.getAll();

      setJelajah(data);
    } catch (error) {
      console.error("Gagal mengambil data jelajahi:", error);

      showToast(
        error.response?.data?.message || "Gagal mengambil data jelajahi",
        "error",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchJelajahi();
  }, []);

  const handleSaveForm = async (formData, isEdit) => {
    try {
      if (!formData.name || !formData.lokasi || !formData.category) {
        showToast("Nama, lokasi, dan kategori wajib diisi", "error");
        return;
      }

      if (!formData.description) {
        showToast("Deskripsi wajib diisi", "error");
        return;
      }

      setIsSubmitting(true);

      let imageData = formData.image || null;

      if (formData.imageFile) {
        imageData = await uploadApi.uploadImage("jelajahi", formData.imageFile);
      }

      const payload = buildJelajahiPayload({
        ...formData,
        image: imageData,
      });

      if (isEdit) {
        const updated = await jelajahiApi.update(formData.id, payload);

        setJelajah((prev) =>
          prev.map((j) => (j.id === formData.id ? updated : j)),
        );

        showToast(`"${updated.name}" berhasil diperbarui`);
      } else {
        const created = await jelajahiApi.create(payload);

        setJelajah((prev) => [created, ...prev]);

        showToast(`"${created.name}" berhasil ditambahkan`);
      }

      setModalForm({ isOpen: false, data: null, isEdit: false });
    } catch (error) {
      console.error("Gagal menyimpan jelajahi:", error);

      showToast(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Gagal menyimpan data jelajahi",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleHapus = async (id) => {
    try {
      setIsSubmitting(true);

      await jelajahiApi.delete(id);

      setJelajah((prev) => prev.filter((j) => j.id !== id));
      setModalHapus(null);

      showToast("Data berhasil dihapus", "error");
    } catch (error) {
      console.error("Gagal menghapus jelajahi:", error);

      showToast(
        error.response?.data?.message || "Gagal menghapus data jelajahi",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = jelajah.filter((j) => {
    const keyword = search.toLowerCase();

    return (
      (j.name || "").toLowerCase().includes(keyword) ||
      (j.category || "").toLowerCase().includes(keyword) ||
      (j.lokasi || "").toLowerCase().includes(keyword)
    );
  });

  if (isLoading) return <LoadingSpinner text="Memuat Data Jelajah UMKM..." />;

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
                {filtered.map((j) => {
                  const sosialMedia = getSosialMedia(j);

                  return (
                    <tr
                      key={j.id}
                      className="hover:bg-teal-50/30 transition-colors bg-white"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={getImageUrl(j.image, "sm")}
                            alt={j.image?.alt || j.name || "Jelajahi"}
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
                          {sosialMedia.Instagram || "-"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="mb-1.5">
                          <CategoryBadge category={j.category} />
                        </div>

                        <p className="text-xs font-bold text-gray-500">
                          Est: {j.priceRange || "-"}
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
                            onClick={() => setModalHapus(j)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length > 0 && (
          <p className="text-[11px] font-bold text-gray-400 mt-5 text-right uppercase tracking-wider">
            Menampilkan {filtered.length} dari {jelajah.length} tempat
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

export default KelolaJelajahi;
