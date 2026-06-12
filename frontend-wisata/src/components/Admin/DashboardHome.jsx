// src/components/Admin/DashboardHome.jsx

import { useEffect, useMemo, useState } from "react";
import LoadingSpinner from "../Admin/LoadingSpinner";
import {
  FiGlobe,
  FiShoppingBag,
  FiDollarSign,
  FiTag,
  FiDownload,
  FiBarChart2,
  FiCalendar,
  FiSave,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiX,
  FiCheckCircle,
  FiAlertCircle,
  FiRefreshCw,
  FiClock,
} from "react-icons/fi";

import { dashboardApi } from "../../services/dashboardApi";
import { offlineSaleApi } from "../../services/offlineSaleApi";
import { reportApi } from "../../services/reportApi";

const getToday = () => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
};

const formatRupiah = (value) =>
  `Rp ${Number(value || 0).toLocaleString("id-ID")}`;

const formatDateTime = (dateValue) => {
  if (!dateValue) return "-";
  return new Date(dateValue).toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const initialOfflineForm = (date = getToday()) => ({
  id: null,
  salesDate: date,
  cashAmount: "",
  qrisAmount: "",
  transferAmount: "",
  otherAmount: "",
  note: "",
});

// ── Stat Card ──────────────────────────────────────────
const StatCard = ({
  icon: Icon,
  title,
  value,
  subtitle,
  accent = "#008282",
  bg = "#e6f7f7",
}) => (
  <div
    className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4"
    style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
  >
    <div
      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
      style={{ background: bg }}
    >
      <Icon size={20} style={{ color: accent }} />
    </div>
    <div className="min-w-0">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest truncate">
        {title}
      </p>
      <p className="text-xl font-extrabold text-gray-800 mt-0.5 leading-tight truncate">
        {value}
      </p>
      {subtitle && (
        <p className="text-[11px] text-gray-400 mt-0.5">{subtitle}</p>
      )}
    </div>
  </div>
);

// ── Modal Order Detail ─────────────────────────────────
const ModalOrderDetail = ({ order, onClose }) => {
  const customerName =
    order.guestName || order.customerName || order.user?.name || "Guest";
  const customerEmail =
    order.guestEmail || order.customerEmail || order.user?.email || "-";
  const isPaid = order.paymentStatus === "PAID";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 flex justify-between items-center border-b border-gray-100">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Detail Transaksi
            </p>
            <h3 className="font-extrabold text-gray-800 text-base leading-tight">
              Order Online
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <FiX size={16} />
          </button>
        </div>

        <div className="p-6 space-y-4 overflow-y-auto max-h-[70vh]">
          {/* Order ID + Status */}
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                Order ID
              </p>
              <p className="font-extrabold text-[#008282] text-sm break-all mt-0.5">
                {order.id}
              </p>
            </div>
            <span
              className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase ${
                isPaid
                  ? "bg-green-50 text-green-700 border border-green-100"
                  : "bg-yellow-50 text-yellow-700 border border-yellow-100"
              }`}
            >
              {order.paymentStatus || order.status}
            </span>
          </div>

          {/* Customer */}
          <div className="bg-gray-50 rounded-2xl p-4 grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase">
                Pembeli
              </p>
              <p className="font-bold text-gray-800 text-sm mt-0.5">
                {customerName}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase">
                Email
              </p>
              <p className="font-bold text-gray-800 text-sm mt-0.5 break-all">
                {customerEmail}
              </p>
            </div>
          </div>

          {/* Visit schedule */}
          <div
            className="rounded-2xl p-4 grid grid-cols-2 gap-3 border border-[#c3eaea]"
            style={{ background: "#f0fbfb" }}
          >
            <div>
              <p
                className="text-[10px] font-bold uppercase"
                style={{ color: "#008282" }}
              >
                Tgl Kunjungan
              </p>
              <p className="text-sm font-bold text-gray-700 mt-0.5">
                {order.visitDate || "-"}
              </p>
            </div>
            <div>
              <p
                className="text-[10px] font-bold uppercase"
                style={{ color: "#008282" }}
              >
                Jam
              </p>
              <p className="text-sm font-bold text-gray-700 mt-0.5">
                {order.visitTime || "-"}
              </p>
            </div>
          </div>

          {/* Item */}
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">
              Item
            </p>
            <div className="flex justify-between items-center bg-gray-50 p-3.5 rounded-xl border border-gray-100">
              <div>
                <p className="text-sm font-bold text-gray-800">{order.title}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  {formatRupiah(order.price)} × {order.qty}
                </p>
              </div>
              <p className="font-extrabold text-[#008282]">
                {formatRupiah(order.total)}
              </p>
            </div>
          </div>

          {/* Inclusions */}
          {order.inclusions?.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">
                Fasilitas
              </p>
              <div className="flex flex-wrap gap-1.5">
                {order.inclusions.map((inc, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-bold px-2.5 py-1 bg-white border border-gray-200 rounded-lg text-gray-600 flex items-center gap-1"
                  >
                    <FiCheckCircle size={10} className="text-green-500" /> {inc}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-6 pb-6 pt-2">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-2xl text-sm font-extrabold text-white active:scale-[0.98] transition-all"
            style={{
              background: "linear-gradient(135deg,#008282,#00a3a3)",
              boxShadow: "0 6px 20px rgba(0,130,130,0.2)",
            }}
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Field Input ────────────────────────────────────────
const Field = ({ label, children }) => (
  <div>
    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
      {label}
    </label>
    {children}
  </div>
);

const inputCls =
  "w-full border border-gray-200 bg-gray-50 rounded-xl px-3 py-2.5 text-sm font-bold text-gray-700 focus:outline-none focus:border-[#008282] focus:bg-white focus:ring-2 focus:ring-[#008282]/10 transition-all";

// ── Main Component ─────────────────────────────────────
const DashboardHome = () => {
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [dashboard, setDashboard] = useState(null);
  const [offlineSales, setOfflineSales] = useState([]);
  const [offlineForm, setOfflineForm] = useState(initialOfflineForm());
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingOffline, setIsSavingOffline] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const onlineOrders = dashboard?.onlineOrders || [];

  const selectedOfflineSale = useMemo(
    () => offlineSales.find((item) => item.salesDate === selectedDate),
    [offlineSales, selectedDate],
  );

  const offlineFormTotal = useMemo(
    () =>
      Number(offlineForm.cashAmount || 0) +
      Number(offlineForm.qrisAmount || 0) +
      Number(offlineForm.transferAmount || 0) +
      Number(offlineForm.otherAmount || 0),
    [offlineForm],
  );

  const recentOfflineSales = useMemo(
    () =>
      [...offlineSales]
        .sort((a, b) => String(b.salesDate).localeCompare(String(a.salesDate)))
        .slice(0, 7),
    [offlineSales],
  );

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [dashboardData, offlineData] = await Promise.all([
        dashboardApi.getDashboard(selectedDate),
        offlineSaleApi.getAll(),
      ]);
      setDashboard(dashboardData);
      setOfflineSales(offlineData);
    } catch (error) {
      console.error("Gagal mengambil dashboard:", error);
      showToast(
        error.response?.data?.message || "Gagal mengambil data dashboard",
        "error",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  useEffect(() => {
    if (selectedOfflineSale) {
      setOfflineForm({
        id: selectedOfflineSale.id,
        salesDate: selectedOfflineSale.salesDate,
        cashAmount: selectedOfflineSale.cashAmount || "",
        qrisAmount: selectedOfflineSale.qrisAmount || "",
        transferAmount: selectedOfflineSale.transferAmount || "",
        otherAmount: selectedOfflineSale.otherAmount || "",
        note: selectedOfflineSale.note || "",
      });
    } else {
      setOfflineForm(initialOfflineForm(selectedDate));
    }
  }, [selectedOfflineSale, selectedDate]);

  const handleOfflineChange = (e) => {
    const { name, value } = e.target;
    setOfflineForm((prev) => ({
      ...prev,
      [name]: name.includes("Amount")
        ? value === ""
          ? ""
          : Number(value)
        : value,
    }));
  };

  const handleSaveOffline = async () => {
    try {
      setIsSavingOffline(true);
      const payload = {
        salesDate: offlineForm.salesDate,
        cashAmount: Number(offlineForm.cashAmount || 0),
        qrisAmount: Number(offlineForm.qrisAmount || 0),
        transferAmount: Number(offlineForm.transferAmount || 0),
        otherAmount: Number(offlineForm.otherAmount || 0),
        note: offlineForm.note,
      };
      let saved;
      if (offlineForm.id) {
        saved = await offlineSaleApi.update(offlineForm.id, payload);
        setOfflineSales((prev) =>
          prev.map((item) => (item.id === saved.id ? saved : item)),
        );
        showToast("Penjualan offline berhasil diperbarui");
      } else {
        saved = await offlineSaleApi.create(payload);
        setOfflineSales((prev) => [saved, ...prev]);
        showToast("Penjualan offline berhasil ditambahkan");
      }
      setSelectedDate(saved.salesDate);
      await fetchData();
    } catch (error) {
      console.error("Gagal simpan offline:", error);
      showToast(
        error.response?.data?.message || "Gagal menyimpan penjualan offline",
        "error",
      );
    } finally {
      setIsSavingOffline(false);
    }
  };

  const handleDeleteOffline = async (sale) => {
    const confirmed = window.confirm(
      `Hapus data offline tanggal ${sale.salesDate}?`,
    );
    if (!confirmed) return;
    try {
      await offlineSaleApi.delete(sale.id);
      setOfflineSales((prev) => prev.filter((item) => item.id !== sale.id));
      if (sale.salesDate === selectedDate)
        setOfflineForm(initialOfflineForm(selectedDate));
      showToast("Penjualan offline berhasil dihapus", "error");
      await fetchData();
    } catch (error) {
      console.error("Gagal hapus offline:", error);
      showToast(
        error.response?.data?.message || "Gagal menghapus penjualan offline",
        "error",
      );
    }
  };

  const handleDownloadReport = async (type) => {
    try {
      setIsDownloading(true);
      await reportApi.downloadSalesReport({ type, date: selectedDate });
      showToast(
        type === "weekly"
          ? "Laporan mingguan berhasil diunduh"
          : "Laporan harian berhasil diunduh",
      );
    } catch (error) {
      console.error("Gagal download laporan:", error);
      showToast(
        error.response?.data?.message || "Gagal mengunduh laporan",
        "error",
      );
    } finally {
      setIsDownloading(false);
    }
  };

  if (isLoading) return <LoadingSpinner text="Menganalisa Data Transaksi..." />;

  const onlineRevenue = dashboard?.onlineRevenue || 0;
  const offlineRevenue = dashboard?.offlineRevenue || 0;
  const totalRevenue = dashboard?.totalRevenue || 0;
  const onlineTicketsSold = dashboard?.onlineTicketsSold || 0;
  const isUpdateMode = !!offlineForm.id;

  return (
    <div
      className="space-y-6"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes slideDown { from { opacity:0; transform:translateY(-10px); } to { opacity:1; transform:translateY(0); } }
        .toast-in { animation: slideDown 0.3s ease both; }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        .fade-in { animation: fadeIn 0.3s ease both; }
        .table-row:hover { background: #f8fffe; }
      `}</style>

      {/* ── Toast ── */}
      {toast && (
        <div
          className="toast-in fixed top-5 right-5 z-[60] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-bold"
          style={{ background: toast.type === "error" ? "#dc2626" : "#008282" }}
        >
          {toast.type === "error" ? (
            <FiAlertCircle size={16} />
          ) : (
            <FiCheckCircle size={16} />
          )}
          {toast.msg}
        </div>
      )}

      {/* ── Header / Filter ── */}
      <div
        className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
      >
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Wisataku Admin
          </p>
          <h1 className="text-xl font-extrabold text-gray-900 mt-0.5">
            Dashboard Penjualan
          </h1>
          <p className="text-xs text-gray-400 font-medium mt-0.5">
            Pantau pendapatan online, offline, dan ekspor laporan.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          {/* Date picker */}
          <div className="relative">
            <FiCalendar
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="pl-8 pr-3 py-2.5 border border-gray-200 bg-gray-50 rounded-xl text-sm font-bold text-gray-700 focus:outline-none focus:border-[#008282] transition-all w-full"
            />
          </div>

          <button
            onClick={() => handleDownloadReport("daily")}
            disabled={isDownloading}
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-gray-50 transition-all active:scale-95 disabled:opacity-50"
          >
            <FiDownload size={13} /> Harian
          </button>

          <button
            onClick={() => handleDownloadReport("weekly")}
            disabled={isDownloading}
            className="flex items-center justify-center gap-2 text-white px-4 py-2.5 rounded-xl text-xs font-bold active:scale-95 disabled:opacity-50 transition-all"
            style={{
              background: "linear-gradient(135deg,#008282,#00a3a3)",
              boxShadow: "0 4px 14px rgba(0,130,130,0.2)",
            }}
          >
            <FiBarChart2 size={13} /> Mingguan
          </button>
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          icon={FiGlobe}
          title="Online"
          value={formatRupiah(onlineRevenue)}
          subtitle={`Per ${selectedDate}`}
          accent="#3b82f6"
          bg="#eff6ff"
        />
        <StatCard
          icon={FiShoppingBag}
          title="Offline"
          value={formatRupiah(offlineRevenue)}
          subtitle="Input loket manual"
          accent="#f97316"
          bg="#fff7ed"
        />
        <StatCard
          icon={FiDollarSign}
          title="Total Harian"
          value={formatRupiah(totalRevenue)}
          subtitle="Online + Offline"
          accent="#008282"
          bg="#e6f7f7"
        />
        <StatCard
          icon={FiTag}
          title="Tiket Terjual"
          value={onlineTicketsSold.toLocaleString("id-ID")}
          subtitle="dari order online"
          accent="#8b5cf6"
          bg="#f5f3ff"
        />
      </div>

      {/* ── Input Offline ── */}
      <div
        className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
        style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
      >
        {/* Section header */}
        <div className="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-extrabold text-gray-800 text-base">
              Input Penjualan Offline
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Maks. 1 data per tanggal — gunakan Update jika sudah ada.
            </p>
          </div>
          <span
            className={`self-start sm:self-auto text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wide ${
              isUpdateMode
                ? "bg-amber-50 text-amber-600 border border-amber-100"
                : "bg-green-50 text-green-600 border border-green-100"
            }`}
          >
            {isUpdateMode ? "✏️ Mode Update" : "＋ Input Baru"}
          </span>
        </div>

        <div className="p-5 grid grid-cols-2 md:grid-cols-5 gap-3">
          <Field label="Tanggal">
            <input
              type="date"
              name="salesDate"
              value={offlineForm.salesDate}
              onChange={(e) =>
                setOfflineForm((p) => ({ ...p, salesDate: e.target.value }))
              }
              className={inputCls}
            />
          </Field>
          <Field label="Cash">
            <input
              type="number"
              name="cashAmount"
              value={offlineForm.cashAmount}
              onChange={handleOfflineChange}
              className={inputCls}
              placeholder="0"
            />
          </Field>
          <Field label="QRIS">
            <input
              type="number"
              name="qrisAmount"
              value={offlineForm.qrisAmount}
              onChange={handleOfflineChange}
              className={inputCls}
              placeholder="0"
            />
          </Field>
          <Field label="Transfer">
            <input
              type="number"
              name="transferAmount"
              value={offlineForm.transferAmount}
              onChange={handleOfflineChange}
              className={inputCls}
              placeholder="0"
            />
          </Field>
          <Field label="Lainnya">
            <input
              type="number"
              name="otherAmount"
              value={offlineForm.otherAmount}
              onChange={handleOfflineChange}
              className={inputCls}
              placeholder="0"
            />
          </Field>

          {/* Note — spans 4 cols */}
          <div className="col-span-2 md:col-span-4">
            <Field label="Catatan">
              <input
                type="text"
                name="note"
                value={offlineForm.note}
                onChange={handleOfflineChange}
                className={inputCls}
                placeholder="Contoh: Penjualan loket hari ini"
              />
            </Field>
          </div>

          {/* Total + Save */}
          <div className="col-span-2 md:col-span-1 flex flex-col justify-end gap-2">
            <div className="bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-100">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                Total Offline
              </p>
              <p
                className="text-lg font-extrabold mt-0.5"
                style={{ color: "#008282" }}
              >
                {formatRupiah(offlineFormTotal)}
              </p>
            </div>
            <button
              onClick={handleSaveOffline}
              disabled={isSavingOffline}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-extrabold text-white active:scale-95 disabled:opacity-50 transition-all"
              style={{
                background: "linear-gradient(135deg,#008282,#00a3a3)",
                boxShadow: "0 4px 14px rgba(0,130,130,0.2)",
              }}
            >
              {isSavingOffline ? (
                <>
                  <FiRefreshCw size={13} className="animate-spin" />{" "}
                  Menyimpan...
                </>
              ) : (
                <>
                  <FiSave size={13} /> {isUpdateMode ? "Update" : "Simpan"}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── Online Orders Table ── */}
      <div
        className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
        style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
      >
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-extrabold text-gray-800 text-base">
              Order Online Hari Ini
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Sumber: Website / Midtrans · {selectedDate}
            </p>
          </div>
          <span className="text-[11px] font-bold text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
            {onlineOrders.length} order
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[700px]">
            <thead>
              <tr className="border-b border-gray-100">
                {[
                  "Order ID",
                  "Pelanggan",
                  "Item",
                  "Qty",
                  "Total",
                  "Status",
                  "",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-3 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {onlineOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-gray-300">
                      <FiClock size={28} />
                      <p className="text-sm font-semibold text-gray-400">
                        Belum ada order online pada tanggal ini
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                onlineOrders.map((o) => (
                  <tr key={o.id} className="table-row transition-colors">
                    <td className="px-5 py-3.5 font-extrabold text-[#008282] max-w-[150px] truncate text-xs">
                      {o.id}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-gray-800 text-sm">
                        {o.guestName || o.user?.name || "Guest"}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {o.guestEmail || o.user?.email || "-"}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-gray-700 text-sm">
                        {o.title}
                      </p>
                      <p className="text-[10px] text-gray-400 uppercase">
                        {o.refType || o.type || "-"}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 font-bold text-gray-700">
                      {o.qty}
                    </td>
                    <td className="px-5 py-3.5 font-extrabold text-gray-800 whitespace-nowrap">
                      {formatRupiah(o.total)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                          o.paymentStatus === "PAID"
                            ? "bg-green-50 text-green-700 border border-green-100"
                            : "bg-yellow-50 text-yellow-700 border border-yellow-100"
                        }`}
                      >
                        {o.paymentStatus || o.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-xl transition-all active:scale-95"
                        style={{ background: "#e6f7f7", color: "#008282" }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#c3eaea")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "#e6f7f7")
                        }
                      >
                        <FiEye size={12} /> Detail
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Offline History Table ── */}
      <div
        className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
        style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
      >
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-extrabold text-gray-800 text-base">
            Riwayat Input Offline
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            7 data terakhir · Klik Edit untuk memuat ke form di atas
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[700px]">
            <thead>
              <tr className="border-b border-gray-100">
                {[
                  "Tanggal",
                  "Cash",
                  "QRIS",
                  "Transfer",
                  "Lainnya",
                  "Total",
                  "Catatan",
                  "",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-3 text-[10px] font-extrabold text-gray-400 uppercase tracking-widest whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentOfflineSales.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-gray-300">
                      <FiShoppingBag size={28} />
                      <p className="text-sm font-semibold text-gray-400">
                        Belum ada input penjualan offline
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                recentOfflineSales.map((sale) => (
                  <tr key={sale.id} className="table-row transition-colors">
                    <td className="px-5 py-3.5 font-extrabold text-orange-500 whitespace-nowrap">
                      {sale.salesDate}
                    </td>
                    <td className="px-5 py-3.5 text-gray-700 font-semibold whitespace-nowrap">
                      {formatRupiah(sale.cashAmount)}
                    </td>
                    <td className="px-5 py-3.5 text-gray-700 font-semibold whitespace-nowrap">
                      {formatRupiah(sale.qrisAmount)}
                    </td>
                    <td className="px-5 py-3.5 text-gray-700 font-semibold whitespace-nowrap">
                      {formatRupiah(sale.transferAmount)}
                    </td>
                    <td className="px-5 py-3.5 text-gray-700 font-semibold whitespace-nowrap">
                      {formatRupiah(sale.otherAmount)}
                    </td>
                    <td className="px-5 py-3.5 font-extrabold text-gray-800 whitespace-nowrap">
                      {formatRupiah(sale.totalAmount)}
                    </td>
                    <td className="px-5 py-3.5 text-gray-400 max-w-[160px] truncate">
                      {sale.note || "-"}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedDate(sale.salesDate)}
                          className="flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 rounded-xl bg-[#e6f7f7] text-[#008282] hover:bg-[#c3eaea] transition-colors active:scale-95"
                        >
                          <FiEdit2 size={11} /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteOffline(sale)}
                          className="flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors active:scale-95"
                        >
                          <FiTrash2 size={11} /> Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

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
