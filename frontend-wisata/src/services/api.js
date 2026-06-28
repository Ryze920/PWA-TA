// src/services/api.js
import axios from "axios";
import { getFromCache, saveToCache, STORES } from "./cacheService";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Response interceptor untuk handle offline dan cache fallback
api.interceptors.response.use(
  (response) => {
    // Cache successful API responses
    if (response.config.method === "get") {
      const endpoint = response.config.url;

      // Determine which store to cache to based on endpoint
      let storeName = null;
      if (endpoint.includes("/orders/me")) {
        storeName = STORES.ORDERS;
      } else if (endpoint.includes("/jelajahi")) {
        storeName = STORES.JELAJAHI;
      } else if (endpoint.includes("/destinations")) {
        storeName = STORES.DESTINATIONS;
      }

      if (storeName && response.data?.data) {
        saveToCache(storeName, response.data.data).catch((err) => {
          console.warn("Failed to cache response:", err);
        });
      }
    }

    return response;
  },
  async (error) => {
    const config = error.config;

    // Handle offline or network error
    if (
      !navigator.onLine ||
      error.code === "ECONNABORTED" ||
      error.code === "ENOTFOUND" ||
      error.message === "Network Error"
    ) {
      // Try to return cached data for GET requests
      if (config && config.method === "get") {
        const endpoint = config.url;
        let storeName = null;

        if (endpoint.includes("/orders/me")) {
          storeName = STORES.ORDERS;
        } else if (endpoint.includes("/jelajahi")) {
          storeName = STORES.JELAJAHI;
        } else if (endpoint.includes("/destinations")) {
          storeName = STORES.DESTINATIONS;
        }

        if (storeName) {
          try {
            const cachedData = await getFromCache(storeName);
            if (cachedData && cachedData.length > 0) {
              console.log("Returning cached data for:", endpoint);
              return Promise.resolve({
                data: { data: cachedData },
                status: 200,
                statusText: "OK (from cache)",
                config,
                headers: {},
              });
            }
          } catch (cacheError) {
            console.error("Cache fallback failed:", cacheError);
          }
        }
      }
    }

    return Promise.reject(error);
  },
);

export default api;
