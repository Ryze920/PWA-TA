// src/components/PWAInstallPrompt.jsx

import { useEffect, useState } from "react";
import { FiDownload, FiX, FiZap, FiWifiOff } from "react-icons/fi";
import { IoTicketOutline } from "react-icons/io5";

const PWAInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Cek apakah sudah pernah dismiss atau sudah install
    const alreadyDismissed = localStorage.getItem("pwa-prompt-dismissed");
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches;

    if (alreadyDismissed || isStandalone) return;

    // Tangkap event beforeinstallprompt dari browser
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handler);

    // Tampilkan setelah 1 menit
    const timer = setTimeout(() => {
      setShowPrompt(true);
    }, 60000); // 60 detik

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      clearTimeout(timer);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setShowPrompt(false);
        setDeferredPrompt(null);
      }
    } else {
      // Fallback: arahkan ke panduan manual
      alert(
        'Untuk install: buka menu browser → "Tambahkan ke Layar Utama" atau "Add to Home Screen"'
      );
    }
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setDismissed(true);
    localStorage.setItem("pwa-prompt-dismissed", "true");
  };

  if (!showPrompt || dismissed) return null;

  const benefits = [
    { icon: FiZap, text: "Akses cepat" },
    { icon: FiWifiOff, text: "Mode offline" },
    { icon: IoTicketOutline, text: "Tiket tersimpan" },
  ];

  return (
    <>
      {/* Overlay backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={handleDismiss}
      />

      {/* Bottom Sheet Prompt */}
      <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up">
        <div className="bg-white rounded-t-3xl shadow-2xl p-6 mx-auto max-w-md">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <img
                src="/pwa-192x192.png"
                alt="WisataKu"
                className="w-12 h-12 rounded-2xl shadow"
              />
              <div>
                <p className="font-bold text-gray-900 text-base">
                  Wisataku Kahyangan
                </p>
                <p className="text-xs text-gray-400">kahyangantiket.com</p>
              </div>
            </div>
            <button
              onClick={handleDismiss}
              className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              aria-label="Tutup"
            >
              <FiX />
            </button>
          </div>

          {/* Body */}
          <p className="text-gray-700 text-sm mb-1 font-semibold flex items-center gap-1.5">
            Tambahkan ke Layar Utama <FiDownload className="text-[#008080]" />
          </p>
          <p className="text-gray-500 text-sm mb-5">
            Akses tiket wisata lebih cepat langsung dari HP kamu — bahkan saat
            offline!
          </p>

          {/* Benefits */}
          <div className="flex gap-4 mb-5">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex-1 text-center">
                  <div className="flex justify-center mb-1">
                    <Icon className="text-2xl text-[#008080]" />
                  </div>
                  <p className="text-xs text-gray-500">{item.text}</p>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <button
            onClick={handleInstall}
            className="w-full bg-[#008080] text-white py-3 rounded-2xl font-bold text-sm mb-2"
          >
            Tambahkan ke Layar Utama
          </button>
          <button
            onClick={handleDismiss}
            className="w-full text-gray-400 py-2 text-sm"
          >
            Tidak sekarang
          </button>
        </div>
      </div>
    </>
  );
};

export default PWAInstallPrompt;