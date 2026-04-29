import { useState } from "react";

const KelolaTiket = () => {
  // --- STATE MANAGEMENT ---
  const [showForm, setShowForm] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isEditing, setIsEditing] = useState(false); // Mode Edit di dalam Modal

  // Dummy Data (Nanti diganti API Supabase)
  const [tickets, setTickets] = useState([
    {
      id: 1,
      jenis: "Tiket Reguler",
      harga: 15000,
      deskripsi: "Akses masuk wisata alam dan spot foto utama.",
      foto: "https://via.placeholder.com/150",
    },
    {
      id: 2,
      jenis: "Paket Bundling Makan",
      harga: 35000,
      deskripsi: "Tiket masuk + Kupon makan siang gratis di resto.",
      foto: "https://via.placeholder.com/150",
    },
  ]);

  // --- HANDLER FUNCTIONS ---
  // Membuka Modal Detail
  const handleOpenDetail = (ticket) => {
    setSelectedTicket(ticket);
    setIsEditing(false); // Pastikan masuk bukan mode edit
    setShowDetailModal(true);
  };

  // Menutup Modal Detail
  const handleCloseDetail = () => {
    setShowDetailModal(false);
    setSelectedTicket(null);
  };

  // Fitur Hapus (Dummy)
  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus jenis tiket ini?")) {
      setTickets(tickets.filter((t) => t.id !== id));
      handleCloseDetail();
      alert("Tiket berhasil dihapus!");
    }
  };

  return (
    <div className="space-y-6">
      {/* --- BAGIAN ATAS: HEADER & TOMBOL TAMBAH --- */}
      <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Master Data Tiket
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Kelola jenis, harga, dan informasi tiket yang dijual.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          {showForm ? "✕ Batal Tambah" : "＋ Tambah Tiket Baru"}
        </button>
      </div>

      {/* --- FORM TAMBAH TIKET (Tersembunyi by default) --- */}
      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-blue-500 animate-fade-in">
          <h3 className="text-lg font-bold mb-4">Input Data Tiket Baru</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Jenis Tiket
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Tiket VIP"
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Harga (Rp)
                </label>
                <input
                  type="number"
                  placeholder="Contoh: 50000"
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Deskripsi Singkat
              </label>
              <textarea
                rows="3"
                placeholder="Fasilitas yang didapat..."
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Upload Foto/Ikon Tiket
              </label>
              <input
                type="file"
                accept="image/*"
                className="mt-1 w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-medium transition-colors"
              >
                Simpan ke Database
              </button>
            </div>
          </form>
        </div>
      )}

      {/* --- TABEL DATA TIKET (READ) --- */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Jenis Tiket
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Harga
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {tickets.map((ticket) => (
              <tr
                key={ticket.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img
                      className="h-10 w-10 rounded-full object-cover mr-3"
                      src={ticket.foto}
                      alt=""
                    />
                    <div className="text-sm font-medium text-gray-900">
                      {ticket.jenis}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium">
                  Rp {ticket.harga.toLocaleString("id-ID")}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => handleOpenDetail(ticket)}
                    className="text-blue-600 hover:text-blue-900 bg-blue-50 px-3 py-1 rounded-md"
                  >
                    Lihat Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- MODAL DETAIL & EDIT --- */}
      {showDetailModal && selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-fade-in">
            {/* Header Modal */}
            <div className="bg-gray-900 p-4 flex justify-between items-center">
              <h3 className="text-white font-bold text-lg">
                {isEditing ? "Edit Data Tiket" : "Detail Informasi Tiket"}
              </h3>
              <button
                onClick={handleCloseDetail}
                className="text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>

            {/* Body Modal */}
            <div className="p-6">
              {isEditing ? (
                // --- TAMPILAN MODE EDIT ---
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Jenis Tiket
                    </label>
                    <input
                      type="text"
                      defaultValue={selectedTicket.jenis}
                      className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Harga
                    </label>
                    <input
                      type="number"
                      defaultValue={selectedTicket.harga}
                      className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Deskripsi
                    </label>
                    <textarea
                      defaultValue={selectedTicket.deskripsi}
                      rows="3"
                      className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                    ></textarea>
                  </div>
                </div>
              ) : (
                // --- TAMPILAN MODE DETAIL (BACA SAJA) ---
                <div className="flex flex-col items-center text-center space-y-4">
                  <img
                    src={selectedTicket.foto}
                    alt="Tiket"
                    className="w-32 h-32 object-cover rounded-lg shadow-sm border"
                  />
                  <div>
                    <h4 className="text-2xl font-bold text-gray-800">
                      {selectedTicket.jenis}
                    </h4>
                    <p className="text-xl font-semibold text-green-600 mt-1">
                      Rp {selectedTicket.harga.toLocaleString("id-ID")}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg w-full text-left">
                    <p className="text-sm text-gray-500 font-semibold uppercase mb-1">
                      Deskripsi Fasilitas:
                    </p>
                    <p className="text-gray-800">{selectedTicket.deskripsi}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Modal (Tombol Aksi) */}
            <div className="bg-gray-50 p-4 border-t flex justify-end gap-3">
              {isEditing ? (
                <>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 text-gray-600 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Batal Edit
                  </button>
                  <button className="px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700">
                    Simpan Perubahan
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleDelete(selectedTicket.id)}
                    className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors mr-auto"
                  >
                    Hapus Tiket
                  </button>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-2 text-white bg-yellow-500 rounded-md hover:bg-yellow-600 transition-colors font-medium"
                  >
                    Edit Data
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KelolaTiket;
