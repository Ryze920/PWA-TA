// src/services/adminUserApi.js

import api from "./api";

export const adminUserApi = {
  getAll: async () => {
    const res = await api.get("/admin/users");
    return res.data.data;
  },

  delete: async (id) => {
    const res = await api.delete(`/admin/users/${id}`);
    return res.data;
  },
};
