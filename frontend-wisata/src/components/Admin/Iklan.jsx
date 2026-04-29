import { useState } from "react";

const Iklan = () => {
  const [iklan, setIklan] = useState([
    {
      id: 1,
      klien: "Toko Oleh-Oleh Bu Siti",
      lapak: "Sidebar Kanan",
      tayang: "12 Apr - 12 Mei 2026",
      status: "Aktif",
    },
  ]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm min-h-screen">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Manajemen Konten Iklan
        </h2>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium">
          + Pasang Iklan Baru
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-200 text-gray-600">
              <th className="p-3">Nama Klien / Sponsor</th>
              <th className="p-3">Posisi Lapak</th>
              <th className="p-3">Masa Tayang</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-center">Detail</th>
            </tr>
          </thead>
          <tbody>
            {iklan.map((i) => (
              <tr key={i.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium text-gray-800">{i.klien}</td>
                <td className="p-3 text-gray-600">{i.lapak}</td>
                <td className="p-3 text-gray-600">{i.tayang}</td>
                <td className="p-3">
                  <span className="px-2 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                    {i.status}
                  </span>
                </td>
                <td className="p-3 text-center">
                  <button className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 text-sm">
                    Lihat Konten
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
export default Iklan;
