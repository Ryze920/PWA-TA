import { useState } from "react";

const Banner = () => {
  const [banners, setBanners] = useState([
    {
      id: 1,
      judul: "Promo Liburan Lebaran",
      gambar: "https://via.placeholder.com/800x400",
      status: "Ditampilkan",
    },
    {
      id: 2,
      judul: "Wahana Baru: Flying Fox",
      gambar: "https://via.placeholder.com/800x400",
      status: "Disembunyikan",
    },
  ]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm min-h-screen">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Manajemen Banner Depan
        </h2>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium">
          + Upload Banner
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners.map((b) => (
          <div
            key={b.id}
            className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
          >
            <img
              src={b.gambar}
              alt={b.judul}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 bg-white">
              <h3 className="font-bold text-lg text-gray-800">{b.judul}</h3>
              <div className="flex justify-between items-center mt-4">
                <span
                  className={`px-2 py-1 rounded text-xs font-bold ${b.status === "Ditampilkan" ? "bg-blue-100 text-blue-700" : "bg-gray-200 text-gray-600"}`}
                >
                  {b.status}
                </span>
                <div className="space-x-2">
                  <button className="text-yellow-600 hover:underline text-sm font-bold">
                    Edit
                  </button>
                  <button className="text-red-600 hover:underline text-sm font-bold">
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Banner;
