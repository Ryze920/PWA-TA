import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

const OrderForm = () => {
  // State untuk data input
  const [formData, setFormData] = useState({
    guestName: "",
    email: "",
    ticketType: "Reguler",
    visitDate: "",
  });

  // State untuk hasil tiket (QR Code)
  const [ticketResult, setTicketResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // ---  CEK LOCALSTORAGE SAAT APLIKASI DIBUKA ---
  useEffect(() => {
    // Cek apakah ada tiket tersimpan di HP?
    const savedTicket = localStorage.getItem("myTicket");
    if (savedTicket) {
      setTicketResult(JSON.parse(savedTicket));
    }
  }, []); // [] artinya jalan sekali pas aplikasi dibuka

  // Handle perubahan input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle submit form (Kirim ke Backend)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Tembak ke Backend Node.js kita
      const response = await axios.post(
        "http://localhost:5000/api/order",
        formData,
      );

      // Simpan hasil (termasuk gambar QR) ke state
      setTicketResult(response.data.data);

      // --- LOGIKA PWA: SIMPAN KE LOCAL STORAGE HP ---
      // Ini inti dari fitur Offline Mode
      localStorage.setItem("myTicket", JSON.stringify(response.data.data));
      alert("Tiket berhasil disimpan di HP! Bisa dibuka tanpa internet.");
    } catch (error) {
      console.error(error);
      alert("Gagal membeli tiket! Pastikan Backend menyala.");
    } finally {
      setLoading(false);
    }
  };

  // Fungsi Hapus Tiket (Opsional, buat testing)
  const clearTicket = () => {
    localStorage.removeItem("myTicket");
    setTicketResult(null);
  };

  //   return (
  //     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
  //       <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
  //         {/* JIKA BELUM ADA TIKET, TAMPILKAN FORM */}
  //         {!ticketResult ? (
  //           <>
  //             <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
  //               Beli Tiket Wisata
  //             </h2>
  //             <form onSubmit={handleSubmit} className="space-y-4">
  // <div>
  //   <label className="block text-sm font-medium text-gray-700">
  //     Nama Lengkap
  //   </label>
  //   <input
  //     type="text"
  //     name="guestName"
  //     required
  //     className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
  //     onChange={handleChange}
  //   />
  // </div>

  //               <div>
  //                 <label className="block text-sm font-medium text-gray-700">
  //                   Email
  //                 </label>
  //                 <input
  //                   type="email"
  //                   name="email"
  //                   required
  //                   className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
  //                   onChange={handleChange}
  //                 />
  //               </div>

  //               <div>
  //                 <label className="block text-sm font-medium text-gray-700">
  //                   Jenis Tiket
  //                 </label>
  //                 <select
  //                   name="ticketType"
  //                   className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
  //                   onChange={handleChange}
  //                 >
  //                   <option value="Reguler">Reguler (Rp 15.000)</option>
  //                   <option value="Bundling">Bundling Makan (Rp 35.000)</option>
  //                   <option value="Camping">Camping Ground (Rp 50.000)</option>
  //                 </select>
  //               </div>

  //               <div>
  //                 <label className="block text-sm font-medium text-gray-700">
  //                   Tanggal Kunjungan
  //                 </label>
  //                 <input
  //                   type="date"
  //                   name="visitDate"
  //                   required
  //                   className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
  //                   onChange={handleChange}
  //                 />
  //               </div>

  //               <button
  //                 type="submit"
  //                 disabled={loading}
  //                 className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
  //               >
  //                 {loading ? "Memproses..." : "Bayar & Dapatkan Tiket"}
  //               </button>
  //             </form>
  //           </>
  //         ) : (
  //           /* JIKA SUDAH ADA TIKET, TAMPILKAN QR */
  //           <div className="text-center animate-fade-in">
  //             <div className="bg-green-100 p-4 rounded-lg mb-4">
  //               <h3 className="text-xl font-bold text-green-800">
  //                 Tiket Berhasil Terbit!
  //               </h3>
  //               <p className="text-sm text-green-600">
  //                 Simpan QR Code ini (Screenshot)
  //               </p>
  //             </div>

  //             <div className="border-4 border-black p-2 inline-block bg-white">
  //               {/* Menampilkan Gambar QR Base64 dari Backend */}
  //               <img
  //                 src={ticketResult.qrCodeImage}
  //                 alt="QR Tiket"
  //                 className="w-48 h-48"
  //               />
  //             </div>

  //             <div className="mt-4 text-left space-y-2">
  //               <p>
  //                 <strong>Nama:</strong> {ticketResult.guestName}
  //               </p>
  //               <p>
  //                 <strong>Tanggal:</strong> {ticketResult.visitDate}
  //               </p>
  //               <p className="text-xs text-gray-500 break-all">
  //                 {ticketResult.qrCodeString}
  //               </p>
  //             </div>

  //             <button
  //               onClick={() => setTicketResult(null)}
  //               className="mt-6 w-full bg-gray-600 text-white py-2 rounded-md"
  //             >
  //               Beli Lagi
  //             </button>
  //           </div>
  //         )}
  //       </div>
  //     </div>
  //   );
  // };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        {!ticketResult ? (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
              Beli Tiket Wisata
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  name="guestName"
                  required
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  name="guestName"
                  required
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Jenis Tiket
                </label>
                <select
                  name="ticketType"
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  onChange={handleChange}
                >
                  <option value="Reguler">Reguler (Rp 15.000)</option>
                  <option value="Bundling">Bundling Makan (Rp 35.000)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Tanggal Kunjungan
                </label>
                <input
                  type="date"
                  name="visitDate"
                  required
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  onChange={handleChange}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
              >
                {loading ? "Memproses..." : "Bayar & Dapatkan Tiket"}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center animate-fade-in">
            {/* Indikator Mode Offline/Online */}
            <div className="mb-2 text-xs uppercase tracking-wide text-gray-500">
              Tiket Tersimpan di Perangkat
            </div>

            <div className="bg-green-100 p-4 rounded-lg mb-4">
              <h3 className="text-xl font-bold text-green-800">
                Tiket Kamu Aktif
              </h3>
              <p className="text-sm text-green-600">
                Tunjukkan QR ini ke petugas
              </p>
            </div>

            <div className="border-4 border-black p-2 inline-block bg-white">
              <img
                src={ticketResult.qrCodeImage}
                alt="QR Tiket"
                className="w-48 h-48"
              />
            </div>

            <div className="mt-4 text-left space-y-2">
              <p>
                <strong>Nama:</strong> {ticketResult.guestName}
              </p>
              <p>
                <strong>Tanggal:</strong> {ticketResult.visitDate}
              </p>
              <p className="text-xs text-gray-500 break-all">
                {ticketResult.qrCodeString}
              </p>
            </div>

            <button
              onClick={clearTicket}
              className="mt-6 w-full bg-gray-600 text-white py-2 rounded-md"
            >
              Beli Lagi / Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default OrderForm;
