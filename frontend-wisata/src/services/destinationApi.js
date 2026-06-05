// src/services/destinationApi.js

import api from "./api";

export const destinationApi = {
  getAll: async () => {
    const res = await api.get("/destinations");
    return res.data.data;
  },

  getById: async (id) => {
    const res = await api.get(`/destinations/${id}`);
    return res.data.data;
  },

  create: async (payload) => {
    const res = await api.post("/destinations", payload);
    return res.data.data;
  },

  update: async (id, payload) => {
    const res = await api.put(`/destinations/${id}`, payload);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await api.delete(`/destinations/${id}`);
    return res.data;
  },
};
