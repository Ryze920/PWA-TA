import { useEffect, useState } from "react";
import { getCurrentUser } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import LoadingScreen from "../components/services/LoadingScreen"; // Sesuaikan path-nya

const SuccessPage = () => {
  const [order, setOrder] = useState(null);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 1. useEffect wajib di luar (top-level), jalan sekali saat komponen di-mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600); // Simulasi loading 0.6 detik
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const data = localStorage.getItem("pendingOrder");
    if (data) setOrder(JSON.parse(data));
  }, []);

  const userLogin = getCurrentUser(); // SIMULASI LOGIN
  const isLogin = !!userLogin;

  const handleSendEmail = () => {
    const qrData = JSON.stringify({
      id: order.id,
      title: order.title,
    });

    console.log("EMAIL SENT:", email, qrData);

    setSent(true);
  };

  const handleSaveUser = () => {
    if (!userLogin) return;

    const history = JSON.parse(localStorage.getItem("orders") || "[]");

    const newOrder = {
      ...order,
      id: "ORD-" + Date.now(), // 🔥 unique id
      status: "Active",
      createdAt: new Date().toISOString(),
    };

    history.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(history));
  };

  if (loading) return <LoadingScreen text="Menyiapkan halaman pembayaran..." />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f7f9] p-5">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow">
        <h1 className="text-xl font-bold text-center text-[#008080]">
          Payment Success 🎉
        </h1>

        <p className="text-center text-gray-500 mt-2">{order.title}</p>

        {/* USER LOGIN */}
        {userLogin ? (
          <div className="mt-6">
            <p className="text-center text-sm">
              Order langsung masuk ke riwayat kamu
            </p>

            <button
              onClick={handleSaveUser}
              className="w-full mt-4 bg-[#008080] text-white py-2 rounded-xl"
            >
              Lihat Riwayat
            </button>
          </div>
        ) : (
          /* GUEST FORM */
          <div className="mt-6">
            <p className="text-sm text-center text-gray-500 mb-3">
              Masukkan email untuk kirim tiket
            </p>

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@gmail.com"
              className="w-full border p-2 rounded-xl mb-3"
            />

            <button
              onClick={handleSendEmail}
              className="w-full bg-green-500 text-white py-2 rounded-xl"
            >
              Kirim Email
            </button>

            {sent && (
              <p className="text-green-600 text-center mt-3 text-sm">
                Email berhasil dikirim!
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SuccessPage;
