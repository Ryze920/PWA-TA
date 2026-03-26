import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate", // Update otomatis jika ada versi baru
      includeAssets: ["favicon.ico", "apple-touch-icon.png", "masked-icon.svg"],
      manifest: {
        name: "Wisata App",
        short_name: "Wisata",
        description: "Aplikasi Tiket Wisata Online & Offline",
        theme_color: "#ffffff",
        icons: [
          {
            src: "pwa-192x192.png", // akan buat ikon ini nanti
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pwa-512x512.png", // akan buat ikon ini nanti
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
  preview: {
    allowedHosts: true, // Ini kuncinya! Mengizinkan semua URL ngrok
    host: true, // Agar bisa diakses jaringan
    port: 4173, // Port default preview
  },
});
