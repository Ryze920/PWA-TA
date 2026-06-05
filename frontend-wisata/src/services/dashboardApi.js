// src/services/dashboardApi.js

import api from "./api";

export const dashboardApi = {
  getDashboard: async (date) => {
    const res = await api.get("/admin/dashboard", {
      params: { date },
    });

    return res.data.data;
  },
};
