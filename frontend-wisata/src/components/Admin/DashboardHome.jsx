// src/components/Admin/DashboardHome.jsx
import { useState, useEffect } from "react";
import { Orders } from "../../data/datahome";
import LoadingSpinner from "../Admin/LoadingSpinner";

// ─── Modal Detail Transaksi ──────────────────────────────────
const ModalOrderDetail = ({ order, onClose }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
    style={{ background: "rgba(0,0,0,0.45)" }}
  >
    <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]">
      <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
        <h3 className="font-extrabold text-gray-800 text-lg">
          Detail Transaksi
        </h3>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          ✕
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* Info Order */}
        <div className="flex justify-between items-start border-b pb-4">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">
              ID Transaksi
            </p>
            <p className="font-black text-[#007A8C]">{order.id}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-gray-400 uppercase">
              Status
            </p>
            <span
              className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                order.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {order.status === "Active" ? "Belum Terpakai" : "Sudah Digunakan"}
            </span>
          </div>
        </div>

        {/* Info Pembeli (Simulasi) */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">
              Pembeli
            </p>
            <p className="font-bold text-gray-800">Samsul (User)</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">
              Email
            </p>
            <p className="font-bold text-gray-800">samsul@gmail.com</p>
          </div>
        </div>

        {/* Info Kunjungan */}
        <div className="bg-teal-50/50 p-4 rounded-xl border border-teal-100/50 grid grid-cols-2 gap-2">
          <div>
            <p className="text-[10px] font-bold text-teal-600 uppercase">
              Rencana Kunjungan
            </p>
            <p className="text-sm font-bold text-gray-700">{order.visitDate}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-teal-600 uppercase">
              Waktu/Jam
            </p>
            <p className="text-sm font-bold text-gray-700">
              {order.visitTime} WIB
            </p>
          </div>
        </div>

        {/* Item & Price */}
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">
            Item Yang Dibeli
          </p>
          <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border">
            <div>
              <p className="text-sm font-bold text-gray-800">{order.title}</p>
              <p className="text-[11px] text-gray-500">
                Rp {order.price.toLocaleString()} x {order.qty}
              </p>
            </div>
            <p className="font-black text-[#007A8C]">
              Rp {order.total.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Fasilitas */}
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">
            Inclusions
          </p>
          <div className="flex flex-wrap gap-2">
            {order.inclusions.map((inc, i) => (
              <span
                key={i}
                className="text-[10px] font-bold px-2 py-1 bg-white border border-gray-200 rounded-md text-gray-600"
              >
                ✓ {inc}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl text-sm font-bold bg-[#007A8C] text-white shadow-lg shadow-teal-500/20 active:scale-[0.98]"
        >
          Tutup
        </button>
      </div>
    </div>
  </div>
);

// ─── Komponen Utama ───────────────────────────────────────────
const DashboardHome = () => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setHistory(Orders);
      setIsLoading(false);
    }, 800);
  }, []);

  // Hitung Statistik Otomatis
  const totalTerjual = history.reduce((acc, curr) => acc + curr.qty, 0);
  const totalPendapatan = history.reduce((acc, curr) => acc + curr.total, 0);
  const totalAktif = history.filter((o) => o.status === "Active").length;

  // Fungsi Export ke CSV
  const exportToCSV = () => {
    const headers = ["Order ID, Customer, Item, Qty, Total, Date, Status\n"];
    const rows = history
      .map(
        (o) =>
          `${o.id}, Samsul, ${o.title}, ${o.qty}, ${o.total}, ${o.visitDate}, ${o.status}`,
      )
      .join("\n");

    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("href", url);
    a.setAttribute(
      "download",
      `Rekap-Penjualan-${new Date().toLocaleDateString()}.csv`,
    );
    a.click();
  };

  if (isLoading) return <LoadingSpinner text="Menganalisa Data Transaksi..." />;

  return (
    <div className="space-y-8 animate-[fadeIn_0.3s_ease-out]">
      {/* ─── STAT CARDS ─── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-2xl">
            🎟️
          </div>
          <div>
            <h3 className="text-gray-400 text-[11px] font-bold uppercase tracking-wider">
              Total Tiket Terjual
            </h3>
            <p className="text-2xl font-black text-gray-800 mt-0.5">
              {totalTerjual.toLocaleString()}{" "}
              <span className="text-xs text-gray-400 font-normal">pax</span>
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center text-2xl">
            💰
          </div>
          <div>
            <h3 className="text-gray-400 text-[11px] font-bold uppercase tracking-wider">
              Total Pendapatan
            </h3>
            <p className="text-2xl font-black text-gray-800 mt-0.5">
              Rp {totalPendapatan.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center text-2xl">
            ⏳
          </div>
          <div>
            <h3 className="text-gray-400 text-[11px] font-bold uppercase tracking-wider">
              Tiket Belum Dipakai
            </h3>
            <p className="text-2xl font-black text-gray-800 mt-0.5">
              {totalAktif}{" "}
              <span className="text-xs text-gray-400 font-normal">
                transaksi
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* ─── TABEL RIWAYAT ─── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
          <div>
            <h2 className="text-lg font-black text-gray-800">
              Riwayat Pembelian
            </h2>
            <p className="text-xs text-gray-500 font-medium">
              Data transaksi masuk terbaru
            </p>
          </div>
          <button
            onClick={exportToCSV}
            className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm active:scale-95"
          >
            📥 Download CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-50/50 text-[11px] font-extrabold text-gray-400 uppercase tracking-widest">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Pelanggan</th>
                <th className="px-6 py-4">Item</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {history.map((o) => (
                <tr
                  key={o.id}
                  className="hover:bg-teal-50/20 transition-colors group"
                >
                  <td className="px-6 py-4 font-black text-[#007A8C]">
                    {o.id}
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-800">Samsul</p>
                    <p className="text-[10px] text-gray-400 font-medium">
                      samsul@gmail.com
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-700">{o.title}</p>
                    <p className="text-[10px] text-gray-400 uppercase">
                      {o.type}
                    </p>
                  </td>
                  <td className="px-6 py-4 font-black text-gray-800">
                    Rp {o.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-[10px] font-bold px-2 py-1 rounded-lg uppercase ${
                        o.status === "Active"
                          ? "bg-green-50 text-green-600"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => setSelectedOrder(o)}
                      className="text-[11px] font-bold text-white bg-[#007A8C] px-3 py-1.5 rounded-lg opacity-70 group-hover:opacity-100 hover:bg-[#005f5f] transition-all shadow-md shadow-teal-500/10"
                    >
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Render Modal Detail */}
      {selectedOrder && (
        <ModalOrderDetail
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
};

export default DashboardHome;
