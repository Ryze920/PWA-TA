// src/utils/assetUrl.js
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const assetUrl = (url) => {
  if (!url) return "";

  // URL internet langsung
  if (url.startsWith("http")) return url;

  // Data upload dari backend
  if (url.startsWith("/uploads")) {
    return `${BACKEND_URL}${url}`;
  }

  // Asset lokal Vite / React
  return url;
};
