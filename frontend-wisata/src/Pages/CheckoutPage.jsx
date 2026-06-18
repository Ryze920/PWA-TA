// src/Pages/CheckoutPage.jsx

import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

import { getCurrentUser } from "../utils/auth";
import LoadingScreen from "../components/services/LoadingScreen";

import { orderApi } from "../services/orderApi";
import { paymentApi } from "../services/paymentApi";

const getToday = () => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
};

const normalizeType = (type, data) => {
  const raw = type || data?.type || data?.refType || "ticket";
  return String(raw).toLowerCase();
};

const CheckoutPage = () => {
  const user = getCurrentUser();
  const navigate = useNavigate();
  const { state } = useLocation();

  const data = state?.data;
  const type = normalizeType(state?.type, data);

  const [qty, setQty] = useState(1);
  const [visitDate, setVisitDate] = useState(getToday());
  const [visitTime, setVisitTime] = useState("10:00");
  const [loading, setLoading] = useState(false);

  const total = Number(data?.price || 0) * qty;

  const handlePay = async () => {
    try {
      if (!data?.id) {
        alert("Data item tidak valid");
        return;
      }

      if (!visitDate) {
        alert("Tanggal kunjungan wajib diisi");
        return;
      }

      setLoading(true);

      // 1. Buat order
      const orderResult = await orderApi.create({
        refType: type,
        refId: data.id,
        qty,
        visitDate,
        visitTime,
      });

      const order = orderResult.order;
      const claimToken = orderResult.claimToken; // dari createOrder, bukan payment

      // 2. Buat payment
      const payment = await paymentApi.create(order.id);

      // 3. Simpan ke KEDUA storage sebelum redirect
      // localStorage bisa hilang saat Midtrans redirect di beberapa browser/device
      // sessionStorage lebih tahan terhadap cross-origin redirect
      const checkoutData = {
        orderId: order.id,
        claimToken: claimToken || null,
        guestMode: !user,
      };

      localStorage.setItem("lastCheckout", JSON.stringify(checkoutData));
      sessionStorage.setItem("lastCheckout", JSON.stringify(checkoutData));

      console.log("Saved checkoutData:", checkoutData); // debug — hapus setelah fix

      // 4. Redirect ke Midtrans atau Success page
      if (payment.snapRedirectUrl) {
        window.location.href = payment.snapRedirectUrl;
        return;
      }

      // Fallback kalau tidak ada snapRedirectUrl (misal dev mode)
      navigate("/success", { state: checkoutData });
    } catch (error) {
      console.error("Gagal checkout:", error);
      alert(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Gagal membuat pembayaran",
      );
    } finally {
      setLoading(false);
    }
  };

  if (!data) {
    return (
      <div style={styles.emptyState}>
        <div style={styles.emptyIcon}>🎫</div>
        <p style={styles.emptyText}>Data tidak ditemukan</p>
      </div>
    );
  }

  if (loading) {
    return <LoadingScreen text="Membuat order dan pembayaran..." />;
  }

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerInner}>
          <button onClick={() => navigate(-1)} style={styles.backBtn}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <span style={styles.headerTitle}>Checkout</span>
          <div style={{ width: 36 }} />
        </div>
      </div>

      <div style={styles.content}>
        {/* Venue Card */}
        <div style={styles.card}>
          <div style={styles.venueBadge}>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ marginRight: 5 }}
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {data.location}
          </div>
          <h2 style={styles.venueTitle}>{data.title}</h2>
          <div style={styles.divider} />
          <div style={styles.priceRow}>
            <span style={styles.priceLabel}>Harga per tiket</span>
            <span style={styles.priceValue}>
              Rp {Number(data.price || 0).toLocaleString("id-ID")}
            </span>
          </div>
        </div>

        {/* Schedule Card */}
        <div style={styles.card}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionIcon}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#008282"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <span style={styles.sectionTitle}>Jadwal Kunjungan</span>
          </div>

          <div style={styles.scheduleGrid}>
            <div style={styles.fieldGroup}>
              <label style={styles.fieldLabel}>Tanggal</label>
              <input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                style={styles.input}
              />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.fieldLabel}>Jam</label>
              <input
                type="time"
                value={visitTime}
                onChange={(e) => setVisitTime(e.target.value)}
                style={styles.input}
              />
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-2xl px-3.5 py-3">
            <svg
              className="shrink-0 mt-0.5"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#d97706"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <p className="text-[11px] text-amber-800 font-semibold leading-relaxed">
              Tiket hanya berlaku pada tanggal &amp; jam yang kamu pilih.{" "}
              <span className="font-bold text-amber-700">
                Pastikan kamu tiba tepat waktu
              </span>{" "}
              — tiket yang melewati jadwal tidak dapat digunakan kembali. Pilih
              tanggal kunjungan dengan bijak ya! 😊
            </p>
          </div>
        </div>

        {/* Quantity Card */}
        <div style={styles.card}>
          <div style={styles.qtyRow}>
            <div style={styles.qtyLeft}>
              <div style={styles.sectionIcon}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#008282"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 12V22H4V12" />
                  <path d="M22 7H2v5h20V7z" />
                  <path d="M12 22V7" />
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                </svg>
              </div>
              <span style={styles.sectionTitle}>Jumlah Tiket</span>
            </div>

            <div style={styles.qtyControls}>
              <button
                onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                style={{
                  ...styles.qtyBtn,
                  ...(qty <= 1 ? styles.qtyBtnDisabled : styles.qtyBtnActive),
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <span style={styles.qtyNumber}>{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                style={{ ...styles.qtyBtn, ...styles.qtyBtnActive }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Total Card */}
        <div style={styles.totalCard}>
          <div style={styles.totalTop}>
            <span style={styles.totalLabel}>Total Pembayaran</span>
            <div style={styles.totalBadge}>{qty} tiket</div>
          </div>
          <p style={styles.totalAmount}>Rp {total.toLocaleString("id-ID")}</p>
          {qty > 1 && (
            <p style={styles.totalBreakdown}>
              {qty} × Rp {Number(data.price || 0).toLocaleString("id-ID")}
            </p>
          )}
        </div>
      </div>

      {/* Pay Button — fixed bottom */}
      <div style={styles.footer}>
        <button onClick={handlePay} style={styles.payBtn}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ marginRight: 8 }}
          >
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
            <line x1="1" y1="10" x2="23" y2="10" />
          </svg>
          Bayar Sekarang
        </button>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100dvh",
    backgroundColor: "#f0f4f4",
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    backgroundColor: "#008282",
    paddingTop: "env(safe-area-inset-top, 0px)",
  },
  headerInner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 16px",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: 600,
    letterSpacing: "-0.2px",
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    border: "none",
    background: "rgba(255,255,255,0.15)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
  },
  content: {
    flex: 1,
    overflowY: "auto",
    padding: "16px 16px 100px",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: "16px",
    boxShadow: "0 1px 3px rgba(0,130,130,0.06)",
  },
  venueBadge: {
    display: "inline-flex",
    alignItems: "center",
    backgroundColor: "#e6f5f5",
    color: "#008282",
    fontSize: 12,
    fontWeight: 500,
    padding: "4px 10px",
    borderRadius: 20,
    marginBottom: 10,
  },
  venueTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#0d2b2b",
    margin: "0 0 14px",
    lineHeight: 1.3,
    letterSpacing: "-0.3px",
  },
  divider: {
    height: 1,
    backgroundColor: "#f0f4f4",
    margin: "0 0 12px",
  },
  priceRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceLabel: {
    fontSize: 13,
    color: "#7a9a9a",
    fontWeight: 500,
  },
  priceValue: {
    fontSize: 15,
    fontWeight: 700,
    color: "#008282",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#e6f5f5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    flexShrink: 0,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: "#0d2b2b",
    letterSpacing: "-0.1px",
  },
  scheduleGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: "#7a9a9a",
    textTransform: "uppercase",
    letterSpacing: "0.6px",
  },
  input: {
    border: "1.5px solid #daeaea",
    borderRadius: 10,
    padding: "10px 12px",
    fontSize: 14,
    color: "#0d2b2b",
    backgroundColor: "#fff",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
    fontFamily: "inherit",
    WebkitAppearance: "none",
  },
  qtyRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  qtyLeft: {
    display: "flex",
    alignItems: "center",
  },
  qtyControls: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  qtyBtn: {
    width: 34,
    height: 34,
    borderRadius: "50%",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    transition: "transform 0.1s",
  },
  qtyBtnActive: {
    backgroundColor: "#008282",
    color: "#fff",
  },
  qtyBtnDisabled: {
    backgroundColor: "#e6f5f5",
    color: "#7a9a9a",
  },
  qtyNumber: {
    fontSize: 20,
    fontWeight: 700,
    color: "#0d2b2b",
    minWidth: 24,
    textAlign: "center",
  },
  totalCard: {
    backgroundColor: "#008282",
    borderRadius: 16,
    padding: "18px 16px",
  },
  totalTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: 500,
    color: "rgba(255,255,255,0.75)",
  },
  totalBadge: {
    fontSize: 11,
    fontWeight: 600,
    color: "#008282",
    backgroundColor: "#fff",
    padding: "3px 10px",
    borderRadius: 20,
  },
  totalAmount: {
    fontSize: 30,
    fontWeight: 800,
    color: "#fff",
    margin: 0,
    letterSpacing: "-0.5px",
  },
  totalBreakdown: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    margin: "4px 0 0",
  },
  footer: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    padding: "12px 16px calc(12px + env(safe-area-inset-bottom, 0px))",
    backgroundColor: "#fff",
    borderTop: "1px solid #e6f5f5",
  },
  payBtn: {
    width: "100%",
    backgroundColor: "#008282",
    color: "#fff",
    border: "none",
    borderRadius: 14,
    padding: "16px",
    fontSize: 16,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    letterSpacing: "-0.2px",
    WebkitTapHighlightColor: "transparent",
  },
  emptyState: {
    minHeight: "100dvh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: "#f0f4f4",
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyText: {
    fontSize: 15,
    color: "#7a9a9a",
    fontWeight: 500,
    margin: 0,
  },
};

export default CheckoutPage;
