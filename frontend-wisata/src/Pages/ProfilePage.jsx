import { useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiMail,
  FiUser,
  FiLogOut,
  FiShield,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import ResponsiveImage from "../components/services/ResponsiveImage";
import LoadingScreen from "../components/services/LoadingScreen";

import { getCurrentUser, logout } from "../utils/auth";
import { authApi } from "../services/authApi";

import DefaultAvatar from "../Image/Default-Avatar.png";

const ProfilePage = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const currentUser = getCurrentUser();

        if (!currentUser) {
          navigate("/login", { replace: true });
          return;
        }

        // Ambil data terbaru dari backend
        const profile = await authApi.me();

        setUser(profile);
        localStorage.setItem("user", JSON.stringify(profile));
      } catch (error) {
        console.error("Gagal mengambil profile:", error);

        // Kalau token expired / invalid
        if (error.response?.status === 401) {
          logout();
          navigate("/login", { replace: true });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  if (loading) {
    return <LoadingScreen text="Memuat profile..." />;
  }

  if (!user) {
    return null;
  }

  const avatarImage = user.avatar || DefaultAvatar;

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-28 md:pl-60">
      {/* HERO PROFILE */}
      <div className="relative h-[260px] md:h-[320px] bg-[#0a3d3d] overflow-hidden">
        <ResponsiveImage
          imageSet={avatarImage}
          alt={user.name || "User Avatar"}
          className="w-full h-full object-cover opacity-70"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-12 left-4 md:top-6 z-10 w-9 h-9 rounded-[12px] bg-white/15 border border-white/25 flex items-center justify-center"
        >
          <FiArrowLeft className="text-white text-base" />
        </button>

        {/* PROFILE CONTENT */}
        <div className="absolute bottom-0 left-0 right-0 p-5 z-10 flex items-end gap-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-md bg-white">
            <ResponsiveImage
              imageSet={avatarImage}
              alt={user.name || "User Avatar"}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h1 className="text-[20px] md:text-[24px] font-extrabold text-white leading-tight">
              {user.name}
            </h1>

            <p className="text-xs text-white/70 mt-1">
              {user.role === "ADMIN" ? "Administrator" : "User WisataKu"}
            </p>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div className="px-4 pt-5 space-y-4 max-w-2xl md:mx-auto md:px-6">
        {/* INFO CARD */}
        <div className="bg-white rounded-[20px] border border-black/[0.07] p-4 space-y-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
            Informasi Akun
          </p>

          {/* Nama */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-[#e0f2f1] flex items-center justify-center">
              <FiUser className="text-[#008080]" />
            </div>

            <div>
              <p className="text-[10px] text-gray-400">Nama</p>
              <p className="text-[14px] font-bold text-gray-900">{user.name}</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-[#e0f2f1] flex items-center justify-center">
              <FiMail className="text-[#008080]" />
            </div>

            <div>
              <p className="text-[10px] text-gray-400">Email</p>
              <p className="text-[14px] font-bold text-gray-900">
                {user.email}
              </p>
            </div>
          </div>

          {/* ID */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-[#e0f2f1] flex items-center justify-center">
              <FiUser className="text-[#008080]" />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] text-gray-400">User ID</p>
              <p className="text-[12px] font-bold text-gray-900 break-all">
                {user.id}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-50 text-red-600 rounded-[18px] py-4 text-[14px] font-extrabold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors active:scale-[0.98]"
        >
          <FiLogOut />
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
