// src/services/orderApi.js

import api from "./api";
import {
  getFromCache,
  getCacheById,
  saveToCache,
  STORES,
} from "./cacheService";

export const orderApi = {
  create: async (payload) => {
    const res = await api.post("/orders", payload);
    return res.data.data;
  },

  getMyOrders: async () => {
    const res = await api.get("/orders/me");

    return res.data.data;
  },

  getCachedOrders: async () => {
    try {
      const cached = await getFromCache(STORES.ORDERS);
      return cached || [];
    } catch (error) {
      console.error("Error getting cached orders:", error);
      return [];
    }
  },

  getById: async (id, claimToken) => {
    const res = await api.get(`/orders/${id}`, {
      headers: claimToken ? { "x-claim-token": claimToken } : {},
    });

    return res.data.data;
  },

  getTicket: async (id, claimToken) => {
    const res = await api.get(`/orders/${id}/ticket`, {
      headers: claimToken ? { "x-claim-token": claimToken } : {},
    });

    return res.data.data;
  },

  claimGuestOrder: async (id, payload) => {
    const res = await api.put(`/orders/${id}/claim`, payload);
    return res.data.data;
  },
};
