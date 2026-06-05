// src/services/ticketApi.js

import api from "./api";

export const ticketApi = {
  getAll: async () => {
    const res = await api.get("/tickets");
    return res.data.data;
  },

  getById: async (id) => {
    const res = await api.get(`/tickets/${id}`);
    return res.data.data;
  },

  create: async (payload) => {
    const res = await api.post("/tickets", payload);
    return res.data.data;
  },

  update: async (id, payload) => {
    const res = await api.put(`/tickets/${id}`, payload);
    return res.data.data;
  },

  delete: async (id) => {
    const res = await api.delete(`/tickets/${id}`);
    return res.data;
  },
};
