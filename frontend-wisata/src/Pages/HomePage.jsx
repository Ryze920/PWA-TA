// src/Pages/HomePage.jsx

import { getCurrentUser } from "../utils/auth";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Banner from "../components/User/Banner";
import TicketCard from "../components/User/TicketCard";
import DestinationCard from "../components/User/DestinationCard";
import { FiBell, FiX } from "react-icons/fi";
import ResponsiveImage from "../components/services/ResponsiveImage";
import {
  SkeletonBanner,
  SkeletonTicket,
  SkeletonDestination,
} from "../components/services/SkeletonUI";
import DefaultAvatar from "../Image/Default-Avatar.png";

import { ticketApi } from "../services/ticketApi";
import { bannerApi } from "../services/bannerApi";
import { destinationApi } from "../services/destinationApi";

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [banners, setBanners] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [destinations, setDestinations] = useState([]);

  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [showNotifPrompt, setShowNotifPrompt] = useState(false);

  const isGuest = !currentUser;
  const displayName = currentUser?.name || "Guest";
  const displayGreeting = isGuest ? "Silakan eksplor 👀" : "Siap Berlibur ?";
  const avatarImage = currentUser?.avatar || DefaultAvatar;
  // [FE] Fetch data dari backend
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [ticketData, bannerData, destinationData] = await Promise.all([
          ticketApi.getAll(),
          bannerApi.getAll(),
          destinationApi.getAll(),
        ]);

        setTickets(ticketData);
        setBanners(bannerData);
        setDestinations(destinationData);
      } catch (error) {
        console.error("Gagal mengambil data dari backend:", error);
        console.log("Fallback ke data.js");
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  useEffect(() => {
    setCurrentUser(getCurrentUser());
  }, []);

  // [FE] Pop-up izin notifikasi
  useEffect(() => {
    const notifTimer = setTimeout(() => {
      if (!("Notification" in window)) return;

      const permission = Notification.permission;
      const hasPrompted = localStorage.getItem("pwa_notif_prompted");

      if (permission === "default" && !hasPrompted) {
        setShowNotifPrompt(true);
      }
    }, 2500);

    return () => {
      clearTimeout(notifTimer);
    };
  }, []);

  // [FE] Deteksi banner baru
  useEffect(() => {
    if (!banners || banners.length === 0) return;

    const getBannerKey = (banner) => {
      if (banner.createdAt) {
        return new Date(banner.createdAt).getTime();
      }

      const numericId = Number(banner.id);
      return Number.isNaN(numericId) ? 0 : numericId;
    };

    const bannerKeys = banners.map(getBannerKey);
    const currentMaxBannerKey = Math.max(...bannerKeys);

    const savedMaxBannerKey = localStorage.getItem("last_seen_banner_key");

    if (savedMaxBannerKey && currentMaxBannerKey > Number(savedMaxBannerKey)) {
      const newBanner = banners.find(
        (banner) => getBannerKey(banner) === currentMaxBannerKey,
      );

      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("🎉 Event Baru di WisataKu!", {
          body: `Jangan lewatkan: ${newBanner?.title || "Event terbaru"}`,
          icon: "/vite.svg",
          badge: "/vite.svg",
        });
      }
    }

    localStorage.setItem(
      "last_seen_banner_key",
      currentMaxBannerKey.toString(),
    );
  }, [banners]);

  const handleAllowNotif = async () => {
    if (!("Notification" in window)) {
      alert("Browser tidak support notifikasi");
      setShowNotifPrompt(false);
      return;
    }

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

  const handleDismissNotif = () => {
    localStorage.setItem("pwa_notif_prompted", "true");
    setShowNotifPrompt(false);
  };

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-28 md:pb-0 md:pl-[220px] relative">
      {/* POP-UP NOTIFIKASI */}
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

      {/* HEADER */}
      <div
        className="bg-[#008080] pt-11 pb-20 px-5 relative overflow-hidden
                    md:mx-6 md:mt-6 md:rounded-[20px] md:pt-6 md:pb-6 md:px-6"
      >
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/[0.06]" />
        <div className="absolute -bottom-8 left-6 w-20 h-20 rounded-full bg-white/[0.04]" />

        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-3">
            <ResponsiveImage
              imageSet={avatarImage}
              alt={currentUser?.name || "Avatar"}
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

          <button
            onClick={() => navigate("/about")}
            className="w-10 h-10 rounded-[13px] bg-white/14 hover:bg-white/22 active:scale-95 border border-white/25 flex items-center justify-center relative transition-all"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="4" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
            <span className="absolute top-[7px] right-[7px] w-[7px] h-[7px] bg-yellow-400 rounded-full border-[1.5px] border-[#008282]" />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div
        className="px-4 -mt-12 relative z-10 space-y-6
                      md:px-6 md:mt-4 md:space-y-5"
      >
        {/* Banner */}
        {loading ? <SkeletonBanner /> : <Banner banners={banners} />}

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
              : tickets.map((ticket) => (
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
              : destinations.map((destination) => (
                  <DestinationCard
                    key={destination.id}
                    destination={destination}
                  />
                ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
