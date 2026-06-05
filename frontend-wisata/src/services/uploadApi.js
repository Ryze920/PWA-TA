// src/services/uploadApi.js
import api from "./api";

export const uploadApi = {
  uploadImage: async (folder, file) => {
    const formData = new FormData();
    formData.append("image", file);

    const res = await api.post(`/uploads/${folder}`, formData, {
      headers: {
        "Content-Type": undefined,
      },
    });
    console.log(
      "UPLOAD URL:",
      `${import.meta.env.VITE_API_URL}/uploads/${folder}`,
    );
    console.log("UPLOAD FILE:", file);
    return res.data.data;
  },
};
