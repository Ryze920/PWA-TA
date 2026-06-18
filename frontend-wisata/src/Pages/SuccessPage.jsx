// src/Pages/SuccessPage.jsx
import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import LoadingScreen from "../components/services/LoadingScreen";
import { getCurrentUser } from "../utils/auth";
import { orderApi } from "../services/orderApi";
import { paymentApi } from "../services/paymentApi";

const SuccessPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [searchParams] = useSearchParams();
  const isProduction = import.meta.env.VITE_APP_ENV === "production";
  const userLogin = getCurrentUser();

  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const [message, setMessage] = useState("");
  const [checkoutInfo, setCheckoutInfo] = useState(null);
  const [ticketData, setTicketData] = useState(null);
  const [guestData, setGuestData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Pakai ref supaya interval selalu bisa akses nilai terbaru
  const checkoutInfoRef = useRef(null);
  const ticketDataRef = useRef(null);

  const getCheckoutInfo = () => {
    if (state?.orderId) return state;

    const orderId = searchParams.get("orderId");
    if (orderId) {
      // Prioritas: URL param → localStorage → sessionStorage
      const claimTokenFromUrl = searchParams.get("claimToken");

      const savedLocal = JSON.parse(
        localStorage.getItem("lastCheckout") || "null",
      );
      const savedSession = JSON.parse(
        sessionStorage.getItem("lastCheckout") || "null",
      );
      const saved = savedLocal || savedSession || {};

      const claimToken = claimTokenFromUrl || saved.claimToken || null;

      console.log("claimToken source:", {
        fromUrl: claimTokenFromUrl,
        fromStorage: saved.claimToken,
        final: claimToken,
      });

      return {
        orderId,
        claimToken,
        guestMode: saved.guestMode ?? !userLogin,
      };
    }

    return JSON.parse(localStorage.getItem("lastCheckout") || "null");
  };

  const fetchTicket = async (info) => {
    if (!info?.orderId) return false;

    try {
      setChecking(true);
      const result = await orderApi.getTicket(info.orderId, info.claimToken);
      setTicketData(result);
      ticketDataRef.current = result;
      return true;
    } catch (error) {
      const status = error.response?.status;
      const msg = error.response?.data?.message || "";

      if (status === 400) {
        // Belum PAID — polling terus
        setMessage("Menunggu konfirmasi pembayaran...");
      } else if (status === 403) {
        // claimToken salah atau hilang — stop polling, jangan loop terus
        setMessage(
          "❌ Sesi tiket tidak valid. Coba refresh atau hubungi admin.",
        );
        return "forbidden"; // nilai khusus untuk stop polling
      } else if (status === 404) {
        setMessage("❌ Order tidak ditemukan.");
        return "not_found";
      }
      return false;
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);

      const info = getCheckoutInfo();

      if (!info?.orderId) {
        setMessage("Data order tidak ditemukan");
        setLoading(false);
        return;
      }

      setCheckoutInfo(info);
      checkoutInfoRef.current = info;

      // Sync dari Midtrans jika redirect dengan status sukses
      const transactionStatus = searchParams.get("transaction_status");
      const statusCode = searchParams.get("status_code");

      if (
        (transactionStatus === "capture" ||
          transactionStatus === "settlement") &&
        statusCode === "200"
      ) {
        try {
          await paymentApi.syncStatus(info.orderId);
        } catch (e) {
          console.log("sync status gagal, lanjut polling", e);
        }
      }

      // Coba fetch ticket pertama kali
      await fetchTicket(info);
      setLoading(false);
    };

    init();
  }, []);

  // Polling tiap 3 detik — stop kalau sudah ada ticketData
  useEffect(() => {
    if (!checkoutInfo?.orderId) return;
    if (ticketData) return;

    const interval = setInterval(async () => {
      if (ticketDataRef.current) {
        clearInterval(interval);
        return;
      }
      const result = await fetchTicket(checkoutInfoRef.current);
      // Stop polling kalau 403 atau 404 — tidak ada gunanya retry
      if (result === "forbidden" || result === "not_found") {
        clearInterval(interval);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [checkoutInfo?.orderId, ticketData]);

  const handleDevMarkPaid = async () => {
    const info = checkoutInfoRef.current;
    if (!info?.orderId) return;

    try {
      setLoading(true);
      await paymentApi.markPaidDev(info.orderId);
      const success = await fetchTicket(info);
      if (success) setMessage("Payment berhasil disimulasikan PAID ✅");
    } catch (error) {
      alert(error.response?.data?.message || "Gagal simulasi payment");
    } finally {
      setLoading(false);
    }
  };

  const handleClaimGuest = async () => {
    if (!guestData.name || !guestData.email) {
      alert("Nama dan email wajib diisi");
      return;
    }

    const info = checkoutInfoRef.current;
    if (!info?.orderId || !info?.claimToken) {
      alert("Data order guest tidak lengkap");
      return;
    }

    try {
      setClaiming(true);

      const result = await orderApi.claimGuestOrder(info.orderId, {
        guestName: guestData.name,
        guestEmail: guestData.email,
        guestPhone: guestData.phone,
        claimToken: info.claimToken,
      });

      setTicketData({ order: result.order, qrCodeImage: result.qrCodeImage });
      setMessage("✅ Tiket telah dikirim ke email. Mengalihkan ke home...");

      // Bersihkan localStorage setelah claim berhasil
      localStorage.removeItem("lastCheckout");

      setTimeout(() => navigate("/"), 3000);
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Gagal melengkapi data guest",
      );
    } finally {
      setClaiming(false);
    }
  };

  if (loading) return <LoadingScreen text="Mengecek status pembayaran..." />;

  if (!checkoutInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Data order tidak ditemukan
      </div>
    );
  }

  const order = ticketData?.order;
  const isPaid = Boolean(ticketData);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f7f9] p-5">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow">
        <h1 className="text-xl font-bold text-center text-[#008080]">
          Payment Success 🎉
        </h1>

        <p className="text-center text-gray-500 mt-2 break-all text-sm">
          Order ID: {checkoutInfo.orderId}
        </p>

        {message && (
          <p className="text-center text-sm text-green-600 font-bold mt-3">
            {message}
          </p>
        )}

        {/* Belum PAID */}
        {!isPaid && (
          <>
            <div className="mt-5 bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-700">
              {checking
                ? "Mengecek status pembayaran..."
                : "Menunggu konfirmasi pembayaran dari Midtrans..."}
            </div>

            {!isProduction && (
              <button
                onClick={handleDevMarkPaid}
                className="w-full mt-4 bg-yellow-500 text-white py-3 rounded-xl font-bold"
              >
                Simulasikan Payment PAID
              </button>
            )}
          </>
        )}

        {/* Info order setelah PAID */}
        {isPaid && order && (
          <div className="mt-5 bg-gray-50 rounded-xl p-4">
            <p className="font-bold text-gray-800">{order.title}</p>
            <p className="text-sm text-gray-500 mt-1">
              {order.visitDate} · {order.visitTime}
            </p>
            <p className="text-sm font-bold text-[#008080] mt-2">
              Rp {Number(order.total || 0).toLocaleString("id-ID")}
            </p>
          </div>
        )}

        {/* User login */}
        {userLogin && (
          <div className="mt-6">
            <p className="text-center text-sm text-gray-500">
              Tiket akan masuk ke riwayat kamu.
            </p>
            <button
              onClick={() => navigate("/pesanan")}
              className="w-full mt-4 bg-[#008080] text-white py-3 rounded-xl font-bold"
            >
              Lihat Riwayat
            </button>
          </div>
        )}

        {/* Guest — hanya tampil kalau BUKAN user login */}
        {!userLogin && (
          <div className="mt-6">
            {!isPaid ? (
              <p className="text-xs text-center text-gray-400">
                Form aktif setelah pembayaran dikonfirmasi.
              </p>
            ) : (
              <>
                <p className="text-sm text-center text-gray-500 mb-3">
                  Lengkapi data untuk kirim QR tiket ke email.
                </p>

                <input
                  placeholder="Nama lengkap"
                  value={guestData.name}
                  onChange={(e) =>
                    setGuestData({ ...guestData, name: e.target.value })
                  }
                  className="w-full border p-3 rounded-xl mb-2"
                />
                <input
                  placeholder="Email"
                  type="email"
                  value={guestData.email}
                  onChange={(e) =>
                    setGuestData({ ...guestData, email: e.target.value })
                  }
                  className="w-full border p-3 rounded-xl mb-2"
                />
                <input
                  placeholder="No. HP (opsional)"
                  value={guestData.phone}
                  onChange={(e) =>
                    setGuestData({ ...guestData, phone: e.target.value })
                  }
                  className="w-full border p-3 rounded-xl mb-3"
                />

                <button
                  onClick={handleClaimGuest}
                  disabled={claiming}
                  className="w-full bg-green-500 text-white py-3 rounded-xl font-bold disabled:opacity-50"
                >
                  {claiming ? "Menyimpan..." : "Kirim QR ke Email"}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SuccessPage;
