import { useState } from "react";
import { Scanner } from "@yudiel/react-qr-scanner";
import axios from "axios";

const AdminScan = () => {
  const [scanResult, setScanResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [cameraActive, setCameraActive] = useState(true);

  // Fungsi saat QR Code terbaca
  const handleScan = async (detectedCodes) => {
    if (loading) return; // Cegah scan berulang kalau lagi loading

    const [formData, setFormData] = useState({
      guestName: "",
      email: "",
      ticketType: "Reguler",
      visitDate: "",
    });

    // Ambil data string QR pertama yang terdeteksi
    const rawValue = detectedCodes[0]?.rawValue;

    if (rawValue) {
      setLoading(true);
      setCameraActive(false); // Matikan kamera sebentar saat memproses

      try {
        // --- LOGIKA VALIDASI KE BACKEND ---
        // GANTI URL INI DENGAN IP LAPTOP KAMU YANG ASLI!
        // const response = await axios.post(
        //   "https://4823610bb3259378-158-140-170-67.serveousercontent.com/api/scan",
        //   {
        //     qrString: rawValue,
        //   },
        // );

        const response = await axios.post(
          "http://localhost:5000/api/order",
          formData,
        );

        // Jika Sukses (200 OK)
        setScanResult({
          status: "success",
          message: response.data.message,
          guestName: response.data.guest,
        });
      } catch (err) {
        // Jika Gagal (400/404)
        setScanResult({
          status: "error",
          message: err.response?.data?.message || "Terjadi Kesalahan Server",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  // Fungsi Reset untuk scan ulang
  const resetScanner = () => {
    setScanResult(null);
    setErrorMsg("");
    setCameraActive(true);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
        Admin Scanner
      </h2>

      {/* AREA KAMERA */}
      {cameraActive && !scanResult ? (
        <div className="border-4 border-blue-500 rounded-lg overflow-hidden relative">
          {/* Library Scanner */}
          <Scanner
            onScan={handleScan}
            onError={(error) => console.log(error)}
            components={{ audio: false, finder: true }} // Matikan suara bip
          />
          <p className="absolute bottom-4 left-0 right-0 text-center text-white bg-black/50 py-1">
            Arahkan kamera ke QR Code
          </p>
        </div>
      ) : (
        // HASIL SCAN
        <div
          className={`p-6 rounded-lg text-center ${scanResult?.status === "success" ? "bg-green-100" : "bg-red-100"}`}
        >
          {scanResult?.status === "success" ? (
            <>
              <div className="text-5xl mb-2">✅</div>
              <h3 className="text-xl font-bold text-green-800">
                IZIN DITERIMA
              </h3>
              <p className="text-green-700 mt-2">Nama Tamu:</p>
              <p className="text-2xl font-bold text-gray-800">
                {scanResult.guestName}
              </p>
            </>
          ) : (
            <>
              <div className="text-5xl mb-2">⛔</div>
              <h3 className="text-xl font-bold text-red-800">AKSES DITOLAK</h3>
              <p className="text-red-700 mt-2 font-semibold">
                {scanResult?.message}
              </p>
            </>
          )}

          <button
            onClick={resetScanner}
            className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700"
          >
            SCAN LAGI
          </button>
        </div>
      )}

      {loading && (
        <div className="mt-4 text-center text-gray-500 animate-pulse">
          Memeriksa Data ke Server...
        </div>
      )}
    </div>
  );
};

export default AdminScan;
