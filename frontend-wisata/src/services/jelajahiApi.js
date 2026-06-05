// src/services/jelajahiApi.js

import api from "./api";

export const jelajahiApi = {
  getAll: async () => {
    const res = await api.get("/jelajahi");
    return res.data.data;
  },

  getById: async (id) => {
    const res = await api.get(`/jelajahi/${id}`);
    return res.data.data;
  },

  create: async (payload) => {
    const res = await api.post("/jelajahi", payload);
    return res.data.data;
  },

  update: async (id, payload) => {
    const res = await api.put(`/jelajahi/${id}`, payload);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await api.delete(`/jelajahi/${id}`);
    return res.data;
  },
};
