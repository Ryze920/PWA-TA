// src/services/offlineSaleApi.js

import api from "./api";

export const offlineSaleApi = {
  getAll: async () => {
    const res = await api.get("/offline-sales");
    return res.data.data;
  },

  create: async (payload) => {
    const res = await api.post("/offline-sales", payload);
    return res.data.data;
  },

  update: async (id, payload) => {
    const res = await api.put(`/offline-sales/${id}`, payload);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await api.delete(`/offline-sales/${id}`);
    return res.data;
  },
};
