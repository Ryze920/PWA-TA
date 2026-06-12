// src/components/Admin/KelolaUser.jsx

import { useEffect, useMemo, useState } from "react";
import { adminUserApi } from "../../services/adminUserApi";
import LoadingSpinner from "../Admin/LoadingSpinner";

const KelolaUser = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const data = await adminUserApi.getAll();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Gagal mengambil user:", error);

      showToast(
        error.response?.data?.message || "Gagal mengambil data user",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const keyword = search.toLowerCase();

    return users.filter((user) => {
      return (
        (user.name || "").toLowerCase().includes(keyword) ||
        (user.email || "").toLowerCase().includes(keyword) ||
        (user.role || "").toLowerCase().includes(keyword)
      );
    });
  }, [users, search]);

  const handleDelete = async (user) => {
    const confirmed = window.confirm(
      `Yakin ingin menghapus akun "${user.name}"?\n\nAkun akan dihapus, tetapi riwayat transaksi tetap disimpan.`,
    );

    if (!confirmed) return;

    try {
      setDeletingId(user.id);

      await adminUserApi.delete(user.id);

      setUsers((prev) => prev.filter((item) => item.id !== user.id));

      showToast(`Akun "${user.name}" berhasil dihapus`, "error");
    } catch (error) {
      console.error("Gagal menghapus user:", error);

      showToast(
        error.response?.data?.message || "Gagal menghapus user",
        "error",
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Memuat data user..." />;
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-screen">
      {toast && (
        <div
          className="fixed top-5 right-5 z-[60] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-bold"
          style={{
            background: toast.type === "error" ? "#DC2626" : "#007A8C",
          }}
        >
          <span>{toast.type === "error" ? "🗑️" : "✅"}</span>
          {toast.msg}
        </div>
      )}

      <div className="px-6 pt-8 pb-5 border-b border-gray-100 bg-gray-50/30 rounded-t-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">
              Manajemen User
            </h2>

            <p className="text-sm font-medium text-gray-500 mt-1">
              Kelola {users.length} akun pengguna aplikasi WisataKu.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              🔍
            </span>

            <input
              type="text"
              placeholder="Cari nama, email, role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm font-medium bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:border-transparent transition-all"
              style={{ "--tw-ring-color": "#007A8C40" }}
            />
          </div>
        </div>
      </div>

      <div className="p-6">
        {filteredUsers.length === 0 ? (
          <div className="text-center py-20 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm mb-4">
              <span className="text-2xl">👤</span>
            </div>

            <p className="text-lg font-bold text-gray-800">
              Tidak ada user ditemukan
            </p>

            <p className="text-sm text-gray-500 mt-1">
              Coba gunakan kata kunci pencarian lain.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {["User", "Role", "Tanggal Daftar", "Aksi"].map((head) => (
                    <th
                      key={head}
                      className="px-5 py-4 text-[11px] font-extrabold text-gray-500 uppercase tracking-wider"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-teal-50/30 transition-colors bg-white"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-[#e0f2f1] text-[#008080] flex items-center justify-center font-black">
                          {(user.name || user.email || "U")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <p className="font-bold text-gray-900 text-sm">
                            {user.name || "-"}
                          </p>

                          <p className="text-xs font-medium text-gray-500 mt-0.5">
                            {user.email || "-"}
                          </p>

                          <p className="text-[10px] text-gray-400 mt-0.5">
                            ID: {user.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`text-[10px] font-black px-2.5 py-1 rounded-lg uppercase ${
                          user.role === "ADMIN"
                            ? "bg-purple-50 text-purple-700"
                            : "bg-green-50 text-green-700"
                        }`}
                      >
                        {user.role || "USER"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-600 font-semibold">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                        : "-"}
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => handleDelete(user)}
                        disabled={
                          deletingId === user.id || user.role === "ADMIN"
                        }
                        className="text-[11px] font-bold text-red-600 bg-red-50 px-3 py-1.5 rounded-lg hover:bg-red-100 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {deletingId === user.id ? "Menghapus..." : "Hapus"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredUsers.length > 0 && (
          <p className="text-[11px] font-bold text-gray-400 mt-5 text-right uppercase tracking-wider">
            Menampilkan {filteredUsers.length} dari {users.length} user
          </p>
        )}
      </div>
    </div>
  );
};

export default KelolaUser;
