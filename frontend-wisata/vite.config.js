// vite.config.js

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",

      includeAssets: [
        "favicon.ico",
        "apple-touch-icon.png",
        "pwa-192x192.png",
        "pwa-512x512.png",
        "screenshots/mobile-home.png",
        "screenshots/desktop-home.png",
      ],

      manifest: {
        name: "Wisataku Kahyangan",
        short_name: "Kahyangan",
        description: "Aplikasi Tiket Wisata Online & Offline",

        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",

        theme_color: "#008080",
        background_color: "#ffffff",

        lang: "id",
        categories: ["travel", "tourism", "tickets"],

        icons: [
          {
            src: "/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],

        screenshots: [
          {
            src: "/screenshots/mobile-home.png",
            sizes: "780x1688",
            type: "image/png",
            label: "Tampilan mobile Wisataku Kahyangan",
          },
          {
            src: "/screenshots/desktop-home.png",
            sizes: "2560x1440",
            type: "image/png",
            form_factor: "wide",
            label: "Tampilan desktop Wisataku Kahyangan",
          },
        ],
      },

      workbox: {
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
      },

      devOptions: {
        enabled: true,
      },
    }),
  ],

  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    allowedHosts: [".ngrok-free.app", ".ngrok-free.dev"],
  },

  preview: {
    host: "0.0.0.0",
    port: 4173,
    allowedHosts: true,
  },
});
