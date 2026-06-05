// src/components/Admin/AdminScan.jsx

import { useRef, useState } from "react";
import { Scanner } from "@yudiel/react-qr-scanner";
import api from "../../services/api";
import {
  FiCheckCircle,
  FiXCircle,
  FiCamera,
  FiRefreshCw,
  FiAlertTriangle,
  FiInfo,
} from "react-icons/fi";

const AdminScan = () => {
  const [scanResult, setScanResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cameraActive, setCameraActive] = useState(true);

  const processingRef = useRef(false);

  const handleScan = async (detectedCodes) => {
    if (processingRef.current) return;
    const rawValue = detectedCodes?.[0]?.rawValue;
    if (!rawValue) return;

    try {
      processingRef.current = true;
      setLoading(true);
      setCameraActive(false);
      setScanResult(null);

      const res = await api.post("/admin/scan", { qrToken: rawValue });

      setScanResult({
        status: "success",
        message: res.data.message,
        data: res.data.data,
      });
    } catch (err) {
      console.error("Scan QR error:", err);
      setScanResult({
        status: "error",
        message:
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Terjadi kesalahan saat validasi QR",
        data: err.response?.data?.data || null,
      });
    } finally {
      setLoading(false);
    }
  };

  const resetScanner = () => {
    setScanResult(null);
    setCameraActive(true);
    processingRef.current = false;
  };

  const isSuccess = scanResult?.status === "success";

  return (
    <div
      className="max-w-lg mx-auto"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        @keyframes scanLine {
          0%   { top: 12%; }
          50%  { top: 82%; }
          100% { top: 12%; }
        }
        .scan-line {
          animation: scanLine 2.2s ease-in-out infinite;
        }
        @keyframes pulse-ring {
          0%   { transform: scale(1);   opacity: .6; }
          70%  { transform: scale(1.15); opacity: 0; }
          100% { transform: scale(1);   opacity: 0; }
        }
        .pulse-ring {
          animation: pulse-ring 1.8s ease-out infinite;
        }
        @keyframes result-in {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .result-in { animation: result-in 0.4s ease both; }

        @keyframes spin-slow { to { transform: rotate(360deg); } }
        .spin-slow { animation: spin-slow 1s linear infinite; }
      `}</style>

      {/* ── Page Title ── */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-0.5">
          <FiCamera size={18} className="text-[#008282]" />
          <h2 className="text-lg font-extrabold text-gray-800">
            Scan Tiket Pengunjung
          </h2>
        </div>
        <p className="text-sm text-gray-400 pl-7">
          Arahkan kamera ke QR e-ticket pengunjung untuk validasi masuk.
        </p>
      </div>

      {/* ── Camera / Result Area ── */}
      <div
        className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm"
        style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
      >
        {/* Camera View */}
        {cameraActive && !scanResult && (
          <div>
            {/* Viewfinder wrapper */}
            <div
              className="relative bg-black overflow-hidden"
              style={{ aspectRatio: "1/1" }}
            >
              <Scanner
                onScan={handleScan}
                onError={(error) =>
                  console.error("Camera scanner error:", error)
                }
                components={{ audio: false, finder: true }}
              />

              {/* Corner brackets overlay */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="relative w-56 h-56">
                  {/* TL */}
                  <span className="absolute top-0 left-0 w-8 h-8 border-t-[3px] border-l-[3px] border-[#008282] rounded-tl-lg" />
                  {/* TR */}
                  <span className="absolute top-0 right-0 w-8 h-8 border-t-[3px] border-r-[3px] border-[#008282] rounded-tr-lg" />
                  {/* BL */}
                  <span className="absolute bottom-0 left-0 w-8 h-8 border-b-[3px] border-l-[3px] border-[#008282] rounded-bl-lg" />
                  {/* BR */}
                  <span className="absolute bottom-0 right-0 w-8 h-8 border-b-[3px] border-r-[3px] border-[#008282] rounded-br-lg" />
                  {/* Scan line */}
                  <span
                    className="scan-line absolute left-2 right-2 h-[2px] rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, #008282, transparent)",
                    }}
                  />
                </div>
              </div>

              {/* Bottom hint */}
              <div
                className="absolute bottom-0 left-0 right-0 py-3 px-4 text-center"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(0,0,0,0.7) 0%, transparent 100%)",
                }}
              >
                <p className="text-white text-xs font-semibold tracking-wide">
                  Posisikan QR Code di dalam bingkai
                </p>
              </div>
            </div>

            {/* Camera status bar */}
            <div className="px-5 py-3 flex items-center gap-2 border-t border-gray-100">
              <span className="relative flex h-2.5 w-2.5">
                <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#008282]" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#008282]" />
              </span>
              <p className="text-xs font-semibold text-gray-500">
                Kamera aktif — menunggu QR Code...
              </p>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 px-6 gap-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ background: "#e6f7f7" }}
            >
              <FiRefreshCw size={26} className="text-[#008282] spin-slow" />
            </div>
            <div className="text-center">
              <p className="font-bold text-gray-800 text-sm">
                Memvalidasi tiket...
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Menghubungi server, harap tunggu
              </p>
            </div>
          </div>
        )}

        {/* Result: Success */}
        {scanResult && isSuccess && !loading && (
          <div className="result-in">
            {/* Success header */}
            <div
              className="flex flex-col items-center py-8 px-6"
              style={{
                background: "linear-gradient(160deg, #ecfdf5 0%, #d1fae5 100%)",
              }}
            >
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-3 shadow-md shadow-green-200">
                <FiCheckCircle size={32} className="text-green-500" />
              </div>
              <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">
                Tiket Valid
              </p>
              <h3 className="text-2xl font-extrabold text-green-800">
                IZINKAN MASUK
              </h3>
              <p className="text-sm text-green-700 mt-1 font-medium text-center">
                {scanResult.message}
              </p>
            </div>

            {/* Detail rows */}
            <div className="px-5 py-4 space-y-0 divide-y divide-gray-50">
              <InfoRow label="Order ID" value={scanResult.data?.orderId} />
              <InfoRow label="Tiket" value={scanResult.data?.title} />
              <InfoRow
                label="Jumlah"
                value={
                  scanResult.data?.qty ? `${scanResult.data.qty} tiket` : null
                }
              />
              <InfoRow
                label="Tanggal Kunjungan"
                value={scanResult.data?.visitDate}
              />
              <InfoRow
                label="Jam Kunjungan"
                value={scanResult.data?.visitTime}
              />
              <InfoRow
                label="Status"
                value={scanResult.data?.status}
                badge="green"
              />
            </div>

            <div className="px-5 pb-5">
              <button
                onClick={resetScanner}
                className="w-full py-3.5 rounded-2xl font-extrabold text-sm text-white flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                style={{
                  background: "linear-gradient(135deg,#008282,#00a3a3)",
                  boxShadow: "0 6px 20px rgba(0,130,130,0.25)",
                }}
              >
                <FiCamera size={16} /> Scan Tiket Berikutnya
              </button>
            </div>
          </div>
        )}

        {/* Result: Error */}
        {scanResult && !isSuccess && !loading && (
          <div className="result-in">
            {/* Error header */}
            <div
              className="flex flex-col items-center py-8 px-6"
              style={{
                background: "linear-gradient(160deg, #fef2f2 0%, #fee2e2 100%)",
              }}
            >
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-3 shadow-md shadow-red-200">
                <FiXCircle size={32} className="text-red-500" />
              </div>
              <p className="text-xs font-bold text-red-500 uppercase tracking-widest mb-1">
                Tiket Tidak Valid
              </p>
              <h3 className="text-2xl font-extrabold text-red-800">
                AKSES DITOLAK
              </h3>
              <p className="text-sm text-red-700 mt-1 font-medium text-center">
                {scanResult.message}
              </p>
            </div>

            {/* Detail rows (jika ada data) */}
            {scanResult.data && (
              <div className="px-5 py-4 space-y-0 divide-y divide-gray-50">
                <InfoRow label="Order ID" value={scanResult.data?.orderId} />
                <InfoRow label="Tiket" value={scanResult.data?.title} />
                <InfoRow
                  label="Tanggal Kunjungan"
                  value={scanResult.data?.visitDate}
                />
                <InfoRow label="Hari Ini" value={scanResult.data?.today} />
                <InfoRow
                  label="Status Order"
                  value={scanResult.data?.status}
                  badge="red"
                />
                <InfoRow
                  label="Status Pembayaran"
                  value={scanResult.data?.paymentStatus}
                  badge="red"
                />
              </div>
            )}

            <div className="px-5 pb-5">
              <button
                onClick={resetScanner}
                className="w-full py-3.5 rounded-2xl font-extrabold text-sm text-white flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                style={{
                  background: "linear-gradient(135deg,#008282,#00a3a3)",
                  boxShadow: "0 6px 20px rgba(0,130,130,0.25)",
                }}
              >
                <FiRefreshCw size={15} /> Scan Ulang
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Petunjuk Penggunaan ── */}
      <div
        className="mt-4 bg-white rounded-2xl border border-gray-100 p-4"
        style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center shrink-0 mt-0.5">
            <FiInfo size={15} className="text-amber-500" />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-700 mb-1">
              Petunjuk Validasi Tiket
            </p>
            <ul className="text-xs text-gray-500 space-y-1 leading-relaxed list-none">
              <li className="flex items-start gap-1.5">
                <span className="text-[#008282] font-bold mt-0.5">✓</span>
                Scanner hanya menerima QR dari tiket dengan status{" "}
                <span className="font-bold text-gray-700">PAID</span>.
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#008282] font-bold mt-0.5">✓</span>
                Tanggal kunjungan harus sesuai dengan hari ini.
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-500 font-bold mt-0.5">!</span>
                Tiket yang sudah digunakan atau kadaluarsa akan otomatis
                ditolak.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ label, value, badge }) => {
  const badgeColor = {
    green: "bg-green-50 text-green-700 border border-green-100",
    red: "bg-red-50 text-red-700 border border-red-100",
  };

  return (
    <div className="flex items-center justify-between py-2.5 gap-4">
      <p className="text-xs font-semibold text-gray-400 shrink-0">{label}</p>
      {badge ? (
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-full ${badgeColor[badge] || ""}`}
        >
          {value || "-"}
        </span>
      ) : (
        <p className="text-sm font-bold text-gray-800 text-right break-all">
          {value || "-"}
        </p>
      )}
    </div>
  );
};

export default AdminScan;
