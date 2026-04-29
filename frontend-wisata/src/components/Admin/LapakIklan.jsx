import { useState } from "react";

const LapakIklan = () => {
  // Dummy Data murni Frontend
  const [lapak, setLapak] = useState([
    {
      id: 1,
      nama: "Banner Utama (Homepage)",
      ukuran: "1200x400",
      harga: 500000,
      status: "Tersedia",
    },
    {
      id: 2,
      nama: "Sidebar Kanan",
      ukuran: "300x600",
      harga: 250000,
      status: "Penuh",
    },
  ]);
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm min-h-screen">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Manajemen Lapak Iklan
        </h2>
        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
        >
          {isFormOpen ? "Tutup Form" : "+ Tambah Lapak"}
        </button>
      </div>

      {isFormOpen && (
        <div className="mb-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-bold mb-4">
            Buat Lapak Baru (Mockup UI)
          </h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nama Posisi
              </label>
              <input
                type="text"
                className="mt-1 w-full p-2 border rounded-md"
                placeholder="Contoh: Popup Depan"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Ukuran (Pixel)
              </label>
              <input
                type="text"
                className="mt-1 w-full p-2 border rounded-md"
                placeholder="Contoh: 500x500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Harga Sewa / Bulan (Rp)
              </label>
              <input
                type="number"
                className="mt-1 w-full p-2 border rounded-md"
                placeholder="Contoh: 100000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Status
              </label>
              <select className="mt-1 w-full p-2 border rounded-md">
                <option>Tersedia</option>
                <option>Penuh</option>
              </select>
            </div>
            <div className="md:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="bg-green-600 text-white px-4 py-2 rounded-md"
              >
                Simpan Lapak
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-200 text-gray-600">
              <th className="p-3">Posisi Lapak</th>
              <th className="p-3">Ukuran</th>
              <th className="p-3">Harga/Bulan</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {lapak.map((l) => (
              <tr key={l.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium text-gray-800">{l.nama}</td>
                <td className="p-3 text-gray-600">{l.ukuran}</td>
                <td className="p-3 text-blue-600 font-semibold">
                  Rp {l.harga.toLocaleString("id-ID")}
                </td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-bold ${l.status === "Tersedia" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                  >
                    {l.status}
                  </span>
                </td>
                <td className="p-3 text-center flex justify-center gap-2">
                  <button className="text-yellow-600 hover:text-yellow-800 font-bold">
                    Edit
                  </button>
                  <button className="text-red-600 hover:text-red-800 font-bold">
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default LapakIklan;
