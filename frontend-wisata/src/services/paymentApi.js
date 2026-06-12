// src/services/paymentApi.js

import api from "./api";

export const paymentApi = {
  create: async (orderId) => {
    const res = await api.post("/payments/create", { orderId });
    return res.data.data;
  },

  markPaidDev: async (orderId) => {
    const res = await api.post("/payments/dev/mark-paid", { orderId });
    return res.data.data;
  },
};
