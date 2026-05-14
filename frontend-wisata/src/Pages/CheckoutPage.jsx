import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { getCurrentUser } from "../utils/auth";
import LoadingScreen from "../components/services/LoadingScreen"; // Sesuaikan path-nya

const CheckoutPage = () => {
  const user = getCurrentUser();
  const navigate = useNavigate();
  const { state } = useLocation(); // data dari card sebelumnya

  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  const data = state?.data;
  const total = (data?.price || 0) * qty;

  // 1. useEffect wajib di luar (top-level), jalan sekali saat komponen di-mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600); // Simulasi loading 0.6 detik
    return () => clearTimeout(timer);
  }, []);

  // 2. Fungsi handlePay dirapikan dan disatukan
  const handlePay = () => {
    // Cek login terlebih dahulu
    if (!user) {
      localStorage.setItem("redirectAfterLogin", "/checkout");
      navigate("/login");
      return;
    }

    const orderPayload = {
      ...data,
      qty,
      total,
    };

    // simpan sementara (PWA friendly)
    localStorage.setItem("pendingOrder", JSON.stringify(orderPayload));

    // Lanjut ke halaman sukses
    navigate("/success");
  };

  // 3. Tampilkan layar loading jika state loading masih true
  if (loading) return <LoadingScreen text="Menyiapkan halaman pembayaran..." />;

  // 4. Handle jika data tidak ada (misal user akses URL langsung tanpa klik dari detail)
  if (!data)
    return (
      <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">
        Data tidak ditemukan
      </div>
    );

  return (
    <div className="min-h-screen p-5 bg-[#f6f7f9]">
      {/* PRODUCT */}
      <div className="bg-white p-4 rounded-xl mb-4 shadow-sm border border-gray-100">
        <h1 className="font-bold text-lg text-gray-800">{data.title}</h1>
        <p className="text-sm text-gray-500 mt-1">📍 {data.location}</p>
        <p className="text-[#008080] font-bold mt-3 text-lg">
          Rp {data.price.toLocaleString("id-ID")}
        </p>
      </div>

      {/* QTY */}
      <div className="bg-white p-4 rounded-xl mb-4 flex justify-between items-center shadow-sm border border-gray-100">
        <p className="font-bold text-gray-700">Jumlah Tiket</p>
        <div className="flex gap-4 items-center">
          <button
            onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
            className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full font-bold transition-colors"
          >
            -
          </button>
          <span className="font-extrabold text-lg w-4 text-center">{qty}</span>
          <button
            onClick={() => setQty(qty + 1)}
            className="w-8 h-8 flex items-center justify-center bg-[#e0f2f1] text-[#008080] hover:bg-[#008080] hover:text-white rounded-full font-bold transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* TOTAL */}
      <div className="bg-white p-4 rounded-xl mb-8 shadow-sm border border-gray-100">
        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">
          Total Pembayaran
        </p>
        <p className="text-2xl font-black text-[#008080]">
          Rp {total.toLocaleString("id-ID")}
        </p>
      </div>

      {/* BUTTON */}
      <button
        onClick={handlePay}
        className="w-full bg-[#008080] hover:bg-teal-700 active:scale-[0.98] transition-all text-white py-4 rounded-2xl font-extrabold text-lg shadow-lg shadow-teal-500/30"
      >
        Bayar Sekarang
      </button>
    </div>
  );
};

export default CheckoutPage;
