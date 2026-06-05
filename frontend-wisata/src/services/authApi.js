import api from "./api";

export const authApi = {
  register: async (payload) => {
    const res = await api.post("/auth/register", payload);
    return res.data;
  },

  login: async (payload) => {
    const res = await api.post("/auth/login", payload);
    return res.data;
  },

  me: async () => {
    const res = await api.get("/auth/me");
    return res.data;
  },

  forgotPassword: async (payload) => {
    const res = await api.post("/auth/forgot-password", payload);
    return res.data;
  },

  verifyResetOtp: async (payload) => {
    const res = await api.post("/auth/verify-reset-otp", payload);
    return res.data;
  },

  resetPassword: async (payload) => {
    const res = await api.post("/auth/reset-password", payload);
    return res.data;
  },
};
