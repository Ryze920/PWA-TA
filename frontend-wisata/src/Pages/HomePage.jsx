import { useState, useEffect } from "react";
import {
  userData,
  bannerData,
  ticketPackages,
  adDestinations,
} from "../data/datahome";
import Banner from "../components/User/Banner";
import TicketCard from "../components/User/TicketCard";
import DestinationCard from "../components/User/DestinationCard";
import { FiBell, FiX } from "react-icons/fi"; // Tambahkan FiX untuk ikon tutup
import ResponsiveImage from "../components/services/ResponsiveImage";
import {
  SkeletonBanner,
  SkeletonTicket,
  SkeletonDestination,
} from "../components/services/SkeletonUI";
import DefaultAvatar from "../Image/Default-Avatar.png";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../utils/auth";

const HomePage = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  // --- STATE UNTUK POP-UP NOTIFIKASI ---
  const [showNotifPrompt, setShowNotifPrompt] = useState(false);

  const isGuest = !userData || !userData.name;
  const displayName = isGuest ? "Guest" : userData.name;
  const displayGreeting = isGuest ? "Silakan eksplor 👀" : userData.greeting;

  // --- EFEK LOADING & CEK NOTIFIKASI ---
  useEffect(() => {
    // 1. Matikan loading screen setelah 0.8 detik
    const loadingTimer = setTimeout(() => {
      setLoading(false);
    }, 800);

    // 2. Logika Pop-up Notifikasi PWA
    const notifTimer = setTimeout(() => {
      const permission = Notification.permission;
      const hasPrompted = localStorage.getItem("pwa_notif_prompted");

      if (permission === "default" && !hasPrompted) {
        setShowNotifPrompt(true);
      }
    }, 2500);

    return () => {
      clearTimeout(loadingTimer);
      clearTimeout(notifTimer);
    };
  }, []);

  // --- HANDLER NOTIFIKASI ---
  const handleAllowNotif = async () => {
    if (!("Notification" in window)) {
      alert("Browser tidak support notifikasi");
      setShowNotifPrompt(false);
      return;
    }

    // ✅ Harus dipanggil LANGSUNG dari klik user, tidak dibungkus delay
    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      new Notification("🎉 Notifikasi Aktif!", {
        body: "Kamu akan dapat promo terbaru",
        icon: "/vite.svg",
      });
    }

    localStorage.setItem("pwa_notif_prompted", "true");
    setShowNotifPrompt(false);
  };

  // --- EFEK CEK BANNER BARU ---
  useEffect(() => {
    // Kita cari ID banner paling besar (terbaru) dari data saat ini
    const currentMaxBannerId = Math.max(...bannerData.map((b) => b.id));

    // Ambil ID banner terakhir yang direkam aplikasi di HP pengguna
    const savedMaxBannerId = localStorage.getItem("last_seen_banner_id");

    // Jika ada ID baru yang lebih besar dari yang disimpan, berarti ada banner baru!
    if (savedMaxBannerId && currentMaxBannerId > parseInt(savedMaxBannerId)) {
      const newBanner = bannerData.find((b) => b.id === currentMaxBannerId);

      // Cek apakah user sudah mengizinkan notifikasi
      if ("Notification" in window && Notification.permission === "granted") {
        // 🚀 PERBAIKAN DI SINI: Gunakan file LOKAL dari folder 'public'
        new Notification("🎉 Event Baru di WisataKu!", {
          body: `Jangan lewatkan: ${newBanner.title}`,
          // Pastikan file ini ada di dalam folder public/ kamu
          // Jangan gunakan URL Unsplash di sini!
          icon: "/vite.svg", // Ganti dengan nama file logo aplikasimu
          badge: "/vite.svg", // Icon kecil (opsional, biasanya warna solid/transparan)
        });
      }
    }

    // Update ingatan aplikasi dengan ID banner terbaru
    localStorage.setItem("last_seen_banner_id", currentMaxBannerId.toString());
  }, []);
  const handleDismissNotif = () => {
    // Jika user klik 'Nanti Saja', catat di storage agar tidak diganggu lagi
    localStorage.setItem("pwa_notif_prompted", "true");
    setShowNotifPrompt(false);
  };

  const handleLogin = () => {
    // (Pastikan variabel 'form' didefinisikan jika fungsi ini aktif)
    const res = loginUser(form.email, form.password);

    if (!res.success) {
      alert(res.message);
      return;
    }

    const redirect = localStorage.getItem("redirectAfterLogin");

    if (redirect) {
      localStorage.removeItem("redirectAfterLogin");
      navigate(redirect);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-28 md:pb-0 md:pl-[220px] relative">
      {/* --- POP-UP NOTIFIKASI (Tampil jika showNotifPrompt === true) --- */}
      {showNotifPrompt && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-24 md:items-center md:pb-0 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]"
          style={{ background: "rgba(0,0,0,0.3)" }}
        >
          <div className="bg-white w-full max-w-sm rounded-[24px] shadow-2xl p-6 relative animate-[slideUp_0.4s_ease-out]">
            <button
              onClick={handleDismissNotif}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-50 rounded-full p-1.5 transition-colors"
            >
              <FiX className="text-lg" />
            </button>

            <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center mb-4">
              <FiBell className="text-2xl text-[#008080]" />
            </div>

            <h3 className="text-lg font-extrabold text-gray-900 mb-2">
              Jangan Ketinggalan Promo!
            </h3>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              Aktifkan notifikasi untuk mendapatkan info diskon tiket wisata dan
              event terbaru langsung di HP kamu.
            </p>

            <div className="flex gap-3">
              <button
                onClick={handleDismissNotif}
                className="flex-1 py-3 rounded-xl text-sm font-bold text-gray-500 bg-gray-50 hover:bg-gray-100 transition-colors active:scale-95"
              >
                Nanti Saja
              </button>
              <button
                onClick={handleAllowNotif}
                className="flex-1 py-3 rounded-xl text-sm font-bold text-white bg-[#008080] hover:bg-teal-700 transition-all shadow-lg shadow-teal-500/20 active:scale-95"
              >
                Aktifkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER — Tetap muncul langsung tanpa menunggu loading */}
      <div
        className="bg-[#008080] pt-11 pb-20 px-5 relative overflow-hidden
                    md:mx-6 md:mt-6 md:rounded-[20px] md:pt-6 md:pb-6 md:px-6"
      >
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/[0.06]" />
        <div className="absolute -bottom-8 left-6 w-20 h-20 rounded-full bg-white/[0.04]" />

        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-3">
            <ResponsiveImage
              imageSet={userData?.avatar || DefaultAvatar}
              alt={userData?.alt || "Avatar"}
              className="w-11 h-11 rounded-[14px] border-2 border-white/30 object-cover"
            />
            <div>
              <p className="text-[11px] text-white/70 font-medium">
                Buat Harimu Asik 😎
              </p>
              <h1 className="text-[18px] md:text-[20px] font-extrabold text-white leading-tight">
                Hi, {displayName}!
              </h1>
              <div className="inline-flex items-center gap-1 mt-1 bg-white/14 border border-white/18 rounded-full px-2.5 py-1">
                <span className="text-[10px] text-yellow-400 font-700">
                  🎯 {displayGreeting}
                </span>
              </div>
            </div>
          </div>

          <button className="w-10 h-10 rounded-[13px] bg-white/14 border border-white/20 flex items-center justify-center relative">
            <FiBell className="w-4 h-4 text-white" />
            <span className="absolute top-[7px] right-[7px] w-[7px] h-[7px] bg-yellow-400 rounded-full border-[1.5px] border-[#008080]" />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div
        className="px-4 -mt-12 relative z-10 space-y-6
                      md:px-6 md:mt-4 md:space-y-5"
      >
        {/* Render Skeleton Banner atau Banner Asli */}
        {loading ? <SkeletonBanner /> : <Banner banners={bannerData} />}

        {/* Tiket Paket */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-[15px] font-extrabold text-gray-900">
              Tiket Paket 🎟️
            </h2>
            <button className="text-[11px] font-bold text-[#008080] bg-[#e0f2f1] px-3 py-1.5 rounded-full">
              Lihat Semua
            </button>
          </div>
          <div
            className="flex gap-3 overflow-x-auto pb-1 hide-scrollbar snap-x snap-mandatory
                          md:grid md:grid-cols-3 md:overflow-visible md:snap-none"
          >
            {loading
              ? [1, 2, 3].map((n) => <SkeletonTicket key={n} />)
              : ticketPackages.map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} />
                ))}
          </div>
        </div>

        {/* Destinasi Lain */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-[15px] font-extrabold text-gray-900">
              Destinasi Lain 🗺️
            </h2>
            <button className="text-[11px] font-bold text-[#008080] bg-[#e0f2f1] px-3 py-1.5 rounded-full">
              Lihat Semua
            </button>
          </div>
          <div className="flex flex-col gap-3 md:grid md:grid-cols-2">
            {loading
              ? [1, 2, 3].map((n) => <SkeletonDestination key={n} />)
              : adDestinations.map((ad) => (
                  <DestinationCard key={ad.id} destination={ad} />
                ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default HomePage;

// TES NOTIF
// const notif = new Notification("🎉 Test Notif", {
//   body: "Notif sedang diuji",
//   icon: "/vite.svg"
// });

// notif.onshow = () => {
//   console.log("NOTIF BERHASIL DITAMPILKAN");
// };

// notif.onerror = (err) => {
//   console.log("ERROR NOTIF:", err);
// };

// notif.onclose = () => {
//   console.log("NOTIF DITUTUP");
// };
