// src/Pages/LoginPage.jsx
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiEye, FiEyeOff, FiChevronDown } from "react-icons/fi";

import { saveAuth } from "../utils/auth";
import { authApi } from "../services/authApi";

import ResponsiveImage from "../components/services/ResponsiveImage";
import LoadingScreen from "../components/services/LoadingScreen";
import { Datalogin } from "../data/dataNav";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/";

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPwd, setShowPwd] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // LOGIN
  const handleLogin = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      alert("Format email tidak valid");
      return;
    }

    if (!form.password) {
      alert("Password wajib diisi");
      return;
    }

    setLoading(true);

    try {
      const result = await authApi.login({
        email: form.email,
        password: form.password,
      });

      saveAuth({
        token: result.token,
        user: result.user,
      });

      if (result.user.role === "ADMIN") {
        navigate("/admin", { replace: true });
        return;
      }

      if (from?.startsWith("/admin")) {
        alert("Akun ini bukan admin.");
        navigate("/", { replace: true });
        return;
      }

      navigate(from || "/", { replace: true });
    } catch (error) {
      console.error("Login error:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.msg ||
        "Terjadi kesalahan saat login";

      alert(backendMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* LOADING */}
      {loading && <LoadingScreen />}

      <div
        className="min-h-screen bg-[#f6f7f967] font-[Plus_Jakarta_Sans]
                   flex flex-col md:items-center md:justify-center md:p-8"
      >
        <div
          className="flex flex-col min-h-screen md:min-h-0 md:w-full md:max-w-md
                     md:rounded-[32px] md:overflow-hidden
                     md:shadow-2xl md:shadow-teal-900/10"
        >
          {/* HERO IMAGE */}
          <div className="relative h-[260px] flex-shrink-0 overflow-hidden">
            <ResponsiveImage
              imageSet={Datalogin[0].image}
              alt="Login Hero"
              className="w-full h-full object-cover"
            />
            {/* gradient */}
            {/* <div
              className="absolute inset-0 bg-gradient-to-b  
                         from-black/10 via-black/15 to-[#f6f7f9]/95"
            /> */}

            {/* language */}
            <div className="absolute top-12 right-4 md:top-4 z-10">
              <button
                type="button"
                className="flex items-center gap-1.5 bg-white/20
                           border border-white/30 backdrop-blur-md
                           rounded-full px-3 py-1.5"
              >
                <span className="text-[11px] font-bold text-white">
                  Indonesia
                </span>

                <FiChevronDown className="text-white text-[11px]" />
              </button>
            </div>
          </div>

          {/* CARD */}
          <div
            className="bg-white rounded-t-[28px] relative z-10 flex-1
                       px-5 pt-6 pb-8 flex flex-col"
          >
            <h1 className="text-[22px] font-extrabold text-[#008080]">
              Pesan Tiketmu! 🎟️
            </h1>

            <p
              className="text-[11px] text-gray-400 font-medium
                         mt-1.5 leading-relaxed"
            >
              Masuk untuk jelajahi dan pesan destinasi
              <br />
              wisata favoritmu di seluruh Indonesia.
            </p>

            {/* FORM */}
            <div className="flex flex-col gap-2.5 mt-5">
              {/* EMAIL */}
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full bg-[#f6f7f9]
                           border-[1.5px] border-transparent
                           rounded-[14px] px-4 py-3.5
                           text-[13px] font-medium text-gray-800
                           outline-none placeholder:text-gray-400
                           focus:border-[#008080]
                           focus:bg-white transition-colors"
              />

              {/* PASSWORD */}
              <div className="relative">
                <input
                  name="password"
                  type={showPwd ? "text" : "password"}
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full bg-[#f6f7f9]
                             border-[1.5px] border-transparent
                             rounded-[14px] px-4 py-3.5 pr-11
                             text-[13px] font-medium text-gray-800
                             outline-none placeholder:text-gray-400
                             focus:border-[#008080]
                             focus:bg-white transition-colors"
                />

                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3.5 top-1/2
                             -translate-y-1/2 text-gray-400"
                >
                  {showPwd ? (
                    <FiEyeOff className="text-base" />
                  ) : (
                    <FiEye className="text-base" />
                  )}
                </button>
              </div>

              {/* FORGOT */}
              <div className="text-right -mt-1">
                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-[11px] font-bold text-[#008080]"
                >
                  Lupa password?
                </button>
              </div>

              {/* LOGIN BUTTON */}
              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-[#008080] text-white
                           rounded-[16px] py-3.5 text-[13px]
                           font-extrabold hover:bg-[#005f5f]
                           transition-colors active:scale-[0.98]
                           mt-1 disabled:opacity-50"
              >
                {loading ? "Memproses..." : "Masuk Sekarang"}
              </button>
            </div>

            {/* REGISTER */}
            <div className="flex flex-col items-center gap-3 mt-auto pt-6">
              <p className="text-[12px] text-gray-400 font-medium">
                Tidak punya akun?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="text-[#008080] font-extrabold"
                >
                  Daftar sekarang
                </button>
              </p>

              <button
                type="button"
                onClick={() => navigate("/register")}
                className="w-full border-2 border-[#008080]
                           text-[#008080] rounded-[16px]
                           py-3.5 text-[13px] font-extrabold
                           hover:bg-[#e0f2f1]
                           transition-colors active:scale-[0.98]"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
