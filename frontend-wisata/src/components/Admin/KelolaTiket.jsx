// src/components/Admin/KelolaTiket.jsx

import { useState, useEffect } from "react";
import LoadingSpinner from "../Admin/LoadingSpinner";
import { ticketApi } from "../../services/ticketApi";
import { uploadApi } from "../../services/uploadApi";
import { assetUrl } from "../../utils/assetUrl";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?w=800";

const getImageUrl = (image, size = "sm") => {
  const url = image?.jpeg?.[size] || image?.webp?.[size];

  if (!url) return FALLBACK_IMAGE;

  return assetUrl(url);
};

const buildTicketPayload = (formData) => {
  return {
    type: "ticket",
    title: formData.title,
    location: formData.location,
    price: Number(formData.price),
    facilities: formData.facilities || [],
    description: formData.description,
    image: formData.image || null,
    isActive: formData.isActive ?? true,
  };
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
        placeholder={value.length === 0 ? "Ketik lalu Enter atau koma..." : ""}
        className="flex-1 min-w-[150px] text-sm font-semibold text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
      />
    </div>
  );
};

// ─── MODAL DETAIL ──────────────────────────────────────────────
const ModalDetail = ({ data, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
        <div className="relative h-48 overflow-hidden">
          <img
            src={getImageUrl(data.image, "md")}
            alt={data.image?.alt || data.title || "Tiket"}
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
            <span className="text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-[#008080] text-white">
              Tiket
            </span>

            <h3 className="text-white font-extrabold text-xl mt-1.5">
              {data.title}
            </h3>
          </div>
        </div>

        <div className="p-5 space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
              <p className="text-[11px] text-gray-400 font-bold uppercase mb-1">
                Harga
              </p>
              <p className="text-sm font-extrabold text-[#008080]">
                Rp {Number(data.price || 0).toLocaleString("id-ID")}
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
              <p className="text-[11px] text-gray-400 font-bold uppercase mb-1">
                Lokasi
              </p>
              <p className="text-sm font-extrabold text-gray-800">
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

// ─── MODAL FORM ───────────────────────────────────────────────
const ModalForm = ({ data, onClose, onSave, isEdit, isSubmitting }) => {
  const [form, setForm] = useState(
    data
      ? {
          ...data,
          imageFile: null,
          imagePreview: null,
        }
      : {
          title: "",
          location: "",
          price: "",
          description: "",
          facilities: [],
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-50/50">
          <div>
            <h3 className="font-extrabold text-gray-800 text-lg">
              {isEdit ? "Edit Tiket" : "Tambah Tiket Baru"}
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
            className="text-gray-400 hover:bg-gray-200 w-8 h-8 rounded-full flex justify-center items-center disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Foto */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Foto Tiket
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
                Nama Tiket
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: Negri Khayangan A"
              />
            </div>

            {/* Lokasi */}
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
                placeholder="Cth: Magelang Jawa Tengah"
              />
            </div>

            {/* Harga */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase">
                Harga (Rp)
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                className={inputClass}
                placeholder="Cth: 10500"
              />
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

            {/* Deskripsi */}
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
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl font-bold border border-gray-200 text-gray-500 hover:bg-white transition active:scale-[0.98] disabled:opacity-50"
          >
            Batal
          </button>

          <button
            onClick={() => onSave(form, isEdit)}
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl font-bold text-white bg-[#008080] hover:brightness-95 transition active:scale-[0.98] disabled:opacity-50"
          >
            {isSubmitting
              ? "Menyimpan..."
              : isEdit
                ? "Simpan Perubahan"
                : "Tambahkan Tiket"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── MODAL HAPUS ──────────────────────────────────────────────
const ModalHapus = ({ data, onClose, onConfirm, isSubmitting }) => {
  return (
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

        <h3 className="font-extrabold text-gray-900 text-xl">Hapus Tiket?</h3>

        <p className="text-sm text-gray-500 mt-2 mb-8 leading-relaxed">
          <span className="font-bold text-gray-800">"{data.title}"</span> akan
          dihapus secara permanen.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 transition disabled:opacity-50"
          >
            Batal
          </button>

          <button
            onClick={() => onConfirm(data.id)}
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition disabled:opacity-50"
            style={{ background: "#DC2626" }}
          >
            {isSubmitting ? "Menghapus..." : "Ya, Hapus"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── KOMPONEN UTAMA ───────────────────────────────────────────
const KelolaTiket = () => {
  const [tickets, setTickets] = useState([]);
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

  const fetchTickets = async () => {
    try {
      setIsLoading(true);

      const data = await ticketApi.getAll();

      setTickets(data);
    } catch (error) {
      console.error("Gagal mengambil tiket:", error);

      showToast(
        error.response?.data?.message || "Gagal mengambil data tiket",
        "error",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const filteredTickets = tickets.filter((t) => {
    const keyword = search.toLowerCase();

    return (
      (t.title || "").toLowerCase().includes(keyword) ||
      (t.location || "").toLowerCase().includes(keyword)
    );
  });

  const handleSaveForm = async (formData, isEdit) => {
    try {
      if (!formData.title || !formData.location) {
        showToast("Nama tiket dan lokasi wajib diisi", "error");
        return;
      }

      if (!formData.price || Number(formData.price) <= 0) {
        showToast("Harga wajib diisi dan lebih dari 0", "error");
        return;
      }

      if (!formData.description) {
        showToast("Deskripsi wajib diisi", "error");
        return;
      }

      setIsSubmitting(true);

      let imageData = formData.image || null;

      if (formData.imageFile) {
        imageData = await uploadApi.uploadImage("tickets", formData.imageFile);
      }

      const payload = buildTicketPayload({
        ...formData,
        image: imageData,
      });

      if (isEdit) {
        const updated = await ticketApi.update(formData.id, payload);

        setTickets((prev) =>
          prev.map((t) => (t.id === formData.id ? updated : t)),
        );

        showToast(`Tiket "${updated.title}" berhasil diperbarui`);
      } else {
        const created = await ticketApi.create(payload);

        setTickets((prev) => [created, ...prev]);

        showToast(`Tiket "${created.title}" berhasil ditambahkan`);
      }

      setModalForm({ isOpen: false, data: null, isEdit: false });
    } catch (error) {
      console.error("Gagal menyimpan tiket:", error);

      showToast(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Gagal menyimpan tiket",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleHapus = async (id) => {
    try {
      setIsSubmitting(true);

      await ticketApi.delete(id);

      setTickets((prev) => prev.filter((t) => t.id !== id));
      setModalHapus(null);

      showToast("Tiket berhasil dihapus", "error");
    } catch (error) {
      console.error("Gagal menghapus tiket:", error);

      showToast(
        error.response?.data?.message || "Gagal menghapus tiket",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner text="Memuat Tiket..." />;
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-screen">
      {toast && (
        <div
          className="fixed top-5 right-5 z-[60] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-bold animate-[slideIn_0.3s_ease-out]"
          style={{
            background: toast.type === "error" ? "#DC2626" : "#008080",
          }}
        >
          <span className="text-lg">
            {toast.type === "error" ? "⚠️" : "✅"}
          </span>
          {toast.msg}
        </div>
      )}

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

          <div className="flex gap-3 items-center w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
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
              className="text-white px-5 py-2.5 rounded-xl text-sm font-bold bg-[#008080] hover:brightness-95 transition-all shadow-lg shadow-[#008080]/20 whitespace-nowrap"
            >
              + Tambah Tiket
            </button>
          </div>
        </div>
      </div>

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
                  {["Nama Tiket", "Fasilitas", "Harga", "Aksi"].map((h) => (
                    <th
                      key={h}
                      className={`px-5 py-4 text-[11px] font-extrabold text-gray-500 uppercase ${
                        h === "Aksi" ? "text-center" : ""
                      }`}
                    >
                      {h}
                    </th>
                  ))}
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
                          src={getImageUrl(t.image, "sm")}
                          alt={t.image?.alt || t.title || "Tiket"}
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

                        {(!t.facilities || t.facilities.length === 0) && (
                          <span className="text-[11px] text-gray-400">
                            Tidak ada fasilitas
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4 font-black text-sm text-[#008080]">
                      Rp {Number(t.price || 0).toLocaleString("id-ID")}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setModalDetail(t)}
                          className="w-8 h-8 rounded-lg flex justify-center items-center text-gray-400 hover:text-[#008080] hover:bg-[#00808010]"
                          title="Detail Tiket"
                        >
                          👁
                        </button>

                        <button
                          onClick={() =>
                            setModalForm({
                              isOpen: true,
                              data: t,
                              isEdit: true,
                            })
                          }
                          className="w-8 h-8 rounded-lg flex justify-center items-center text-gray-400 hover:text-[#E88040] hover:bg-[#E8804010]"
                          title="Edit Tiket"
                        >
                          ✏️
                        </button>

                        <button
                          onClick={() => setModalHapus(t)}
                          className="w-8 h-8 rounded-lg flex justify-center items-center text-gray-400 hover:text-red-600 hover:bg-red-50"
                          title="Hapus Tiket"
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

        {filteredTickets.length > 0 && (
          <p className="text-[11px] font-bold text-gray-400 mt-5 text-right uppercase tracking-wider">
            Menampilkan {filteredTickets.length} dari {tickets.length} tiket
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

export default KelolaTiket;
