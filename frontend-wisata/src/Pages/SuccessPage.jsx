// src/Pages/SuccessPage.jsx

import { useEffect, useState } from "react";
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
  const [checking, setChecking] = useState(false);
  const [checkoutInfo, setCheckoutInfo] = useState(null);
  const [ticketData, setTicketData] = useState(null);

  const [guestData, setGuestData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const fetchTicket = async (info) => {
    if (!info?.orderId) return false;

    try {
      setChecking(true);

      const result = await orderApi.getTicket(info.orderId, info.claimToken);

      setTicketData(result);
      return true;
    } catch (error) {
      console.log(error.response?.data);

      if (error.response?.status === 400) {
        setMessage(
          error.response?.data?.message || "Menunggu konfirmasi pembayaran...",
        );
      }

      return false;
    } finally {
      setChecking(false);
    }
  };

  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [message, setMessage] = useState("");

  const getCheckoutInfo = () => {
    if (state?.orderId) return state;

    const orderId = searchParams.get("orderId");

    if (orderId) {
      const saved = JSON.parse(localStorage.getItem("lastCheckout") || "{}");

      return {
        orderId,
        claimToken: saved.claimToken,
        guestMode: saved.guestMode,
      };
    }

    return JSON.parse(localStorage.getItem("lastCheckout") || "null");
  };
  useEffect(() => {
    if (!checkoutInfo?.orderId || ticketData) return;

    const interval = setInterval(() => {
      fetchTicket(checkoutInfo);
    }, 3000);

    return () => clearInterval(interval);
  }, [checkoutInfo?.orderId, ticketData]);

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

      // Jika Midtrans redirect dengan status capture/settlement, sync dulu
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

      await fetchTicket(info);
      setLoading(false);
    };

    init();
  }, []);

  const handleDevMarkPaid = async () => {
    try {
      if (!checkoutInfo?.orderId) return;

      setLoading(true);

      await paymentApi.markPaidDev(checkoutInfo.orderId);
      await fetchTicket(checkoutInfo);

      setMessage("Payment berhasil disimulasikan PAID");
    } catch (error) {
      alert(error.response?.data?.message || "Gagal simulasi payment");
    } finally {
      setLoading(false);
    }
  };

  const handleClaimGuest = async () => {
    try {
      if (!guestData.name || !guestData.email) {
        alert("Nama dan email wajib diisi");
        return;
      }

      if (!checkoutInfo?.orderId || !checkoutInfo?.claimToken) {
        alert("Data order guest tidak lengkap");
        return;
      }

      setClaiming(true);

      const result = await orderApi.claimGuestOrder(checkoutInfo.orderId, {
        guestName: guestData.name,
        guestEmail: guestData.email,
        guestPhone: guestData.phone,
        claimToken: checkoutInfo.claimToken,
      });

      setTicketData({
        order: result.order,
        qrCodeImage: result.qrCodeImage,
      });

      setMessage(
        "✅ Pembayaran berhasil. Tiket telah dikirim ke email. Mengalihkan...",
      );

      setTimeout(() => {
        navigate("/");
      }, 3000);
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

  if (loading) {
    return <LoadingScreen text="Mengecek status pembayaran..." />;
  }

  if (!checkoutInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Data order tidak ditemukan
      </div>
    );
  }

  const order = ticketData?.order;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f7f9] p-5">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow">
        <h1 className="text-xl font-bold text-center text-[#008080]">
          Payment Success 🎉
        </h1>

        <p className="text-center text-gray-500 mt-2 break-all">
          Order ID: {checkoutInfo.orderId}
        </p>

        {message && (
          <p className="text-center text-sm text-green-600 font-bold mt-3">
            {message}
          </p>
        )}

        {!ticketData && (
          <div className="mt-5 bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-700">
            Payment belum terbaca PAID oleh backend. Kalau masih testing lokal,
            klik tombol simulasi.
          </div>
        )}
        {!ticketData && !isProduction && (
          <button
            onClick={handleDevMarkPaid}
            className="w-full mt-4 bg-yellow-500 text-white py-3 rounded-xl font-bold"
          >
            Simulasikan Payment PAID
          </button>
        )}

        {ticketData && order && (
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

        {userLogin ? (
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
        ) : (
          <div className="mt-6">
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
              value={guestData.email}
              onChange={(e) =>
                setGuestData({ ...guestData, email: e.target.value })
              }
              className="w-full border p-3 rounded-xl mb-2"
            />

            <input
              placeholder="No. HP"
              value={guestData.phone}
              onChange={(e) =>
                setGuestData({ ...guestData, phone: e.target.value })
              }
              className="w-full border p-3 rounded-xl mb-3"
            />

            <button
              onClick={handleClaimGuest}
              disabled={claiming || !ticketData}
              className="w-full bg-green-500 text-white py-3 rounded-xl font-bold disabled:opacity-50"
            >
              {claiming ? "Menyimpan..." : "Kirim QR ke Email"}
            </button>

            {!ticketData && (
              <p className="text-xs text-center text-gray-400 mt-2">
                Tombol aktif setelah payment PAID.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SuccessPage;
