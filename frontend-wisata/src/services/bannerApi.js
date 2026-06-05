// src/services/bannerApi.js

import api from "./api";

export const bannerApi = {
  getAll: async () => {
    const res = await api.get("/banners");
    return res.data.data;
  },

  getById: async (id) => {
    const res = await api.get(`/banners/${id}`);
    return res.data.data;
  },

  create: async (payload) => {
    const res = await api.post("/banners", payload);
    return res.data.data;
  },

  update: async (id, payload) => {
    const res = await api.put(`/banners/${id}`, payload);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await api.delete(`/banners/${id}`);
    return res.data;
  },
};
