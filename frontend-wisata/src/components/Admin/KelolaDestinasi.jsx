// src/components/Admin/KelolaDestinasi.jsx

import { useState, useEffect } from "react";
import LoadingSpinner from "../Admin/LoadingSpinner";
import { destinationApi } from "../../services/destinationApi";
import { uploadApi } from "../../services/uploadApi";
import { assetUrl } from "../../utils/assetUrl";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=800";

const getImageUrl = (image, size = "md") => {
  const url = image?.jpeg?.[size] || image?.webp?.[size];

  if (!url) return FALLBACK_IMAGE;

  return assetUrl(url);
};

const toArray = (value) => {
  if (!value) return [];

  if (Array.isArray(value)) return value;

  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
};

const toText = (value) => {
  if (!value) return "";

  if (Array.isArray(value)) return value.join("\n");

  return value;
};

const buildDestinationPayload = (formData) => {
  return {
    title: formData.title,
    location: formData.location,
    category: formData.category,
    price: Number(formData.price),
    maxPassengers: Number(formData.maxPassengers),
    duration: formData.duration || "-+ 3 jam",
    description: formData.description,
    route: toArray(formData.routeText),
    facilities: toArray(formData.facilitiesText),
    image: formData.image || null,
    isActive: formData.isActive ?? true,
  };
};

// ── Modal Detail ──────────────────────────────────────────────
const ModalDetail = ({ data, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
        <div className="relative h-48 overflow-hidden">
          <img
            src={getImageUrl(data.image, "md")}
            alt={data.image?.alt || data.title || "Destinasi"}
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

        <div className="p-5 space-y-5">
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                label: "Harga",
                value: `Rp ${Number(data.price || 0).toLocaleString("id-ID")}`,
                color: "#007A8C",
              },
              {
                label: "Durasi",
                value: data.duration || "-",
              },
              {
                label: "Penumpang",
                value: `${data.maxPassengers || 0} Pax`,
              },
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

          <div className="flex items-start gap-3 bg-teal-50/50 p-3 rounded-xl border border-teal-100/50">
            <span className="text-lg">📍</span>

            <div>
              <p className="text-[11px] text-gray-400 font-bold uppercase">
                Lokasi Keberangkatan
              </p>

              <p className="text-sm font-semibold text-gray-700">
                {data.location || "-"}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1.5">
              Deskripsi
            </p>

            <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
              {data.description || "Belum ada deskripsi."}
            </p>
          </div>

          {data.route?.length > 0 && (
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

          {data.facilities?.length > 0 && (
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                Fasilitas
              </p>

              <div className="flex flex-wrap gap-2">
                {data.facilities.map((facility, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-teal-100 text-[#007A8C] bg-teal-50"
                  >
                    {facility}
                  </span>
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
};

// ── Modal Form ──────────────────────────────────────────────
const ModalForm = ({ data, onClose, onSave, isEdit, isSubmitting }) => {
  const [form, setForm] = useState(
    data
      ? {
          ...data,
          routeText: toText(data.route),
          facilitiesText: toText(data.facilities),
          imageFile: null,
          imagePreview: null,
        }
      : {
          title: "",
          location: "",
          category: "Short Trip",
          price: "",
          duration: "-+ 3 jam",
          maxPassengers: "",
          description: "",
          routeText: "",
          facilitiesText: "",
          image: null,
          imageFile: null,
          imagePreview: null,
          isActive: true,
        },
  );

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition bg-gray-50 hover:bg-white focus:bg-white";

  const focusStyle = { "--tw-ring-color": "#007A8C" };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "price" || name === "maxPassengers"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  // ─── FACILITY TAG INPUT ────────────────────────────────────────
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
        className="flex flex-wrap gap-2 w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-[#008080]/20 focus-within:border-[#008080] transition-all cursor-text hover:bg-white"
        onClick={() => document.getElementById("ticket-fac-draft")?.focus()}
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
          id="ticket-fac-draft"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addTag}
          placeholder={
            value.length === 0 ? "Ketik lalu Enter atau koma..." : ""
          }
          className="flex-1 min-w-[150px] text-sm font-semibold text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
        />
      </div>
    );
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("File harus berupa gambar.");
      return;
    }

    const maxSize = 10 * 1024 * 1024; // 10 MB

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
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
            disabled={isSubmitting}
            className="text-gray-400 hover:text-gray-600 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Foto Destinasi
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
                <option value="Medium Trip">Medium Trip</option>
                <option value="Long Trip">Long Trip</option>
                <option value="Suttle">Suttle</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Harga (Rp)
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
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
                value={form.duration}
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
                value={form.maxPassengers}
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
                value={form.description}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                style={focusStyle}
                placeholder="Jelaskan detail paket ini..."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Rute Perjalanan
              </label>

              <textarea
                name="routeText"
                rows={4}
                value={form.routeText}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                style={focusStyle}
                placeholder={`Contoh:
Basecamp Jeep
Hutan Pinus
Bukit Sunrise
Warung Kopi Lereng`}
              />

              <p className="text-[10px] text-gray-400 mt-1">
                Tulis satu rute per baris.
              </p>
            </div>

            {/* Fasilitas */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Fasilitas Tiket
              </label>

              <FacilityTagInput
                value={form.facilities || []}
                onChange={(newTags) =>
                  setForm((prev) => ({ ...prev, facilities: newTags }))
                }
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
            className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition active:scale-[0.98] shadow-lg shadow-[#007A8C]/20 disabled:opacity-50"
            style={{ background: "#007A8C" }}
          >
            {isSubmitting
              ? "Menyimpan..."
              : isEdit
                ? "Simpan Perubahan"
                : "Tambahkan Paket"}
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
          disabled={isSubmitting}
          className="flex-1 py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 transition active:scale-[0.98] disabled:opacity-50"
        >
          Batal
        </button>

        <button
          onClick={() => onConfirm(data.id)}
          disabled={isSubmitting}
          className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition active:scale-[0.98] shadow-lg shadow-red-500/20 disabled:opacity-50"
          style={{ background: "#DC2626" }}
        >
          {isSubmitting ? "Menghapus..." : "Ya, Hapus"}
        </button>
      </div>
    </div>
  </div>
);

// ── Badge Kategori ─────────────────────────────────────────────
const CategoryBadge = ({ category }) => {
  const styles = {
    "Short Trip": { bg: "#E0F7F5", color: "#007A8C" },
    "Medium Trip": { bg: "#EFF6FF", color: "#2563EB" },
    "Long Trip": { bg: "#FEF3E2", color: "#E88040" },
    Suttle: { bg: "#F3E8FF", color: "#7C3AED" },
  };

  const s = styles[category] ?? { bg: "#F3F4F6", color: "#6B7280" };

  return (
    <span
      className="text-[11px] font-bold px-2.5 py-1 rounded-lg border"
      style={{
        background: s.bg,
        color: s.color,
        borderColor: `${s.color}20`,
      }}
    >
      {category}
    </span>
  );
};

// ── Komponen Utama ─────────────────────────────────────────────
const KelolaDestinasi = () => {
  const [destinasi, setDestinasi] = useState([]);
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

  const fetchDestinasi = async () => {
    try {
      setIsLoading(true);

      const data = await destinationApi.getAll();

      setDestinasi(data);
    } catch (error) {
      console.error("Gagal mengambil data destinasi:", error);

      showToast(
        error.response?.data?.message || "Gagal mengambil data destinasi",
        "error",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinasi();
  }, []);

  const handleSaveForm = async (formData, isEdit) => {
    try {
      if (!formData.title || !formData.location || !formData.category) {
        showToast("Nama paket, lokasi, dan kategori wajib diisi", "error");
        return;
      }

      if (!formData.price || Number(formData.price) <= 0) {
        showToast("Harga wajib diisi dan lebih dari 0", "error");
        return;
      }

      if (!formData.maxPassengers || Number(formData.maxPassengers) <= 0) {
        showToast("Max penumpang wajib diisi dan lebih dari 0", "error");
        return;
      }

      if (!formData.description) {
        showToast("Deskripsi wajib diisi", "error");
        return;
      }

      setIsSubmitting(true);

      let imageData = formData.image || null;

      if (formData.imageFile) {
        imageData = await uploadApi.uploadImage(
          "destinations",
          formData.imageFile,
        );
      }

      const payload = buildDestinationPayload({
        ...formData,
        image: imageData,
      });

      if (isEdit) {
        const updated = await destinationApi.update(formData.id, payload);

        setDestinasi((prev) =>
          prev.map((d) => (d.id === formData.id ? updated : d)),
        );

        showToast(`"${updated.title}" berhasil diperbarui`);
      } else {
        const created = await destinationApi.create(payload);

        setDestinasi((prev) => [created, ...prev]);

        showToast(`"${created.title}" berhasil ditambahkan`);
      }

      setModalForm({ isOpen: false, data: null, isEdit: false });
    } catch (error) {
      console.error("Gagal menyimpan destinasi:", error);

      showToast(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Gagal menyimpan destinasi",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleHapus = async (id) => {
    try {
      setIsSubmitting(true);

      await destinationApi.delete(id);

      setDestinasi((prev) => prev.filter((d) => d.id !== id));
      setModalHapus(null);

      showToast("Paket berhasil dihapus", "error");
    } catch (error) {
      console.error("Gagal menghapus destinasi:", error);

      showToast(
        error.response?.data?.message || "Gagal menghapus destinasi",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = destinasi.filter((d) => {
    const keyword = search.toLowerCase();

    return (
      (d.title || "").toLowerCase().includes(keyword) ||
      (d.location || "").toLowerCase().includes(keyword) ||
      (d.category || "").toLowerCase().includes(keyword)
    );
  });

  if (isLoading) return <LoadingSpinner text="Memuat Paket Tour..." />;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-screen">
      {toast && (
        <div
          className="fixed top-5 right-5 z-[60] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-bold transition-all animate-[slideIn_0.3s_ease-out]"
          style={{
            background: toast.type === "error" ? "#DC2626" : "#007A8C",
          }}
        >
          <span className="text-lg">
            {toast.type === "error" ? "🗑️" : "✅"}
          </span>
          {toast.msg}
        </div>
      )}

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
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={getImageUrl(d.image, "sm")}
                          alt={d.image?.alt || d.title || "Thumbnail"}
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

                    <td className="px-5 py-4">
                      <CategoryBadge category={d.category || "Paket"} />
                    </td>

                    <td
                      className="px-5 py-4 font-black text-sm"
                      style={{ color: "#007A8C" }}
                    >
                      Rp {Number(d.price || 0).toLocaleString("id-ID")}
                    </td>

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

        {filtered.length > 0 && (
          <p className="text-[11px] font-bold text-gray-400 mt-5 text-right uppercase tracking-wider">
            Menampilkan {filtered.length} dari {destinasi.length} paket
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

export default KelolaDestinasi;
