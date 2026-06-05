// src/services/reportApi.js

import api from "./api";

export const reportApi = {
  downloadSalesReport: async ({ type = "daily", date }) => {
    const res = await api.get("/reports/sales/export", {
      params: {
        type,
        date,
      },
      responseType: "blob",
    });

    const blobUrl = window.URL.createObjectURL(new Blob([res.data]));

    const a = document.createElement("a");
    a.href = blobUrl;
    a.download =
      type === "weekly"
        ? `Laporan-Mingguan-${date}.xlsx`
        : `Laporan-Harian-${date}.xlsx`;

    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(blobUrl);
  },
};
