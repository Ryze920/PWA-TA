// src/Pages/RegisterPage.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiChevronDown, FiEye, FiEyeOff } from "react-icons/fi";
import ResponsiveImage from "../components/services/ResponsiveImage";
import LoadingScreen from "../components/services/LoadingScreen";

import { Datalogin } from "../data/dataNav";
import { authApi } from "../services/authApi";

const RegisterPage = () => {
  const navigate = useNavigate();

  // LOADING
  const [loading, setLoading] = useState(false);

  // FORM
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // SHOW PASSWORD
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // TERMS
  const [agreed, setAgreed] = useState(false);

  // HANDLE CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // HANDLE REGISTER
  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      alert("Semua field wajib diisi.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      alert("Format email tidak valid.");
      return;
    }

    if (form.password.length < 8) {
      alert("Password minimal 8 karakter.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Password tidak cocok.");
      return;
    }

    if (!agreed) {
      alert("Kamu harus menyetujui syarat & ketentuan.");
      return;
    }

    setLoading(true);

    try {
      const result = await authApi.register({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      alert(result.message || "Registrasi berhasil!");

      navigate("/login");
    } catch (error) {
      console.error("Register error:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.msg ||
        "Terjadi kesalahan saat registrasi.";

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
        className="min-h-screen bg-[#f6f7f9]
                   font-[Plus_Jakarta_Sans]
                   flex flex-col
                   md:items-center
                   md:justify-center
                   md:p-8"
      >
        {/* WRAPPER */}
        <div
          className="flex flex-col
                     min-h-screen
                     md:min-h-0
                     md:w-full
                     md:max-w-md
                     md:rounded-[32px]
                     md:overflow-hidden
                     md:shadow-2xl
                     md:shadow-teal-900/10"
        >
          {/* HERO */}
          <div className="relative h-[250px] flex-shrink-0 overflow-hidden">
            <ResponsiveImage
              imageSet={Datalogin[0].image}
              alt="Register Hero"
              className="w-full h-full object-cover"
            />

            {/* GRADIENT */}
            <div
              className="absolute inset-0
                         bg-gradient-to-b
                         from-black/10
                         via-black/15
                         to-[#f6f7f9]/95"
            />

            {/* LANGUAGE */}
            <div className="absolute top-12 right-4 md:top-4 z-10">
              <button
                type="button"
                className="flex items-center gap-1.5
                           bg-white/20
                           border border-white/30
                           backdrop-blur-md
                           rounded-full
                           px-3 py-1.5"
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
            className="bg-white
                       rounded-t-[28px]
                       -mt-5
                       relative z-10
                       flex-1
                       px-5 pt-6 pb-8
                       flex flex-col
                       md:rounded-none
                       md:mt-0"
          >
            {/* TITLE */}
            <h1 className="text-[21px] font-extrabold text-[#008080] leading-tight">
              Buat Akun Baru 🚀
            </h1>

            <p
              className="text-[11px]
                         text-gray-400
                         font-medium
                         mt-1.5
                         leading-relaxed"
            >
              Daftar dan mulai eksplorasi Wisata Kahyangan untuk menemukan
              tempat dan pengalaman wisata terbaik.
              <br />
              wisata nyaman dan menyenangkan.
            </p>

            {/* FORM */}
            <div className="flex flex-col gap-2.5 mt-5">
              {/* NAMA */}
              <div>
                <p
                  className="text-[9px]
                             font-bold
                             text-gray-400
                             uppercase
                             tracking-wide
                             mb-1.5
                             pl-0.5"
                >
                  Nama Lengkap
                </p>

                <input
                  name="name"
                  type="text"
                  placeholder="Masukkan nama kamu"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full
                             bg-[#f6f7f9]
                             border-[1.5px]
                             border-transparent
                             rounded-[14px]
                             px-4 py-3
                             text-[13px]
                             font-medium
                             text-gray-800
                             outline-none
                             placeholder:text-gray-300
                             focus:border-[#008080]
                             focus:bg-white
                             transition-colors"
                />
              </div>

              {/* EMAIL */}
              <div>
                <p
                  className="text-[9px]
                             font-bold
                             text-gray-400
                             uppercase
                             tracking-wide
                             mb-1.5
                             pl-0.5"
                >
                  Email
                </p>

                <input
                  name="email"
                  type="email"
                  placeholder="kahyanagn@gmail.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full
                             bg-[#f6f7f9]
                             border-[1.5px]
                             border-transparent
                             rounded-[14px]
                             px-4 py-3
                             text-[13px]
                             font-medium
                             text-gray-800
                             outline-none
                             placeholder:text-gray-300
                             focus:border-[#008080]
                             focus:bg-white
                             transition-colors"
                />
              </div>

              {/* PASSWORD */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* PASSWORD */}
                <div>
                  <p
                    className="text-[9px]
                               font-bold
                               text-gray-400
                               uppercase
                               tracking-wide
                               mb-1.5
                               pl-0.5"
                  >
                    Password
                  </p>

                  <div className="relative">
                    <input
                      name="password"
                      type={showPwd ? "text" : "password"}
                      placeholder="Min. 8 karakter"
                      value={form.password}
                      onChange={handleChange}
                      className="w-full
                                 bg-[#f6f7f9]
                                 border-[1.5px]
                                 border-transparent
                                 rounded-[14px]
                                 px-3 py-3 pr-9
                                 text-[12px]
                                 font-medium
                                 text-gray-800
                                 outline-none
                                 placeholder:text-gray-300
                                 focus:border-[#008080]
                                 focus:bg-white
                                 transition-colors"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPwd(!showPwd)}
                      className="absolute
                                 right-3
                                 top-1/2
                                 -translate-y-1/2
                                 text-gray-400"
                    >
                      {showPwd ? (
                        <FiEyeOff className="text-sm" />
                      ) : (
                        <FiEye className="text-sm" />
                      )}
                    </button>
                  </div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div>
                  <p
                    className="text-[9px]
                               font-bold
                               text-gray-400
                               uppercase
                               tracking-wide
                               mb-1.5
                               pl-0.5"
                  >
                    Konfirmasi
                  </p>

                  <div className="relative">
                    <input
                      name="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      placeholder="Ulangi"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      className="w-full
                                 bg-[#f6f7f9]
                                 border-[1.5px]
                                 border-transparent
                                 rounded-[14px]
                                 px-3 py-3 pr-9
                                 text-[12px]
                                 font-medium
                                 text-gray-800
                                 outline-none
                                 placeholder:text-gray-300
                                 focus:border-[#008080]
                                 focus:bg-white
                                 transition-colors"
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute
                                 right-3
                                 top-1/2
                                 -translate-y-1/2
                                 text-gray-400"
                    >
                      {showConfirm ? (
                        <FiEyeOff className="text-sm" />
                      ) : (
                        <FiEye className="text-sm" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* TERMS */}
              <button
                type="button"
                onClick={() => setAgreed(!agreed)}
                className="flex items-start gap-2.5 mt-1 text-left"
              >
                <div
                  className={`w-4 h-4 rounded-[5px]
                  border-2 flex-shrink-0 mt-0.5
                  flex items-center justify-center
                  transition-colors
                  ${
                    agreed
                      ? "bg-[#008080] border-[#008080]"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {agreed && (
                    <svg
                      className="w-2.5 h-2.5"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 12 12"
                    >
                      <polyline points="2 6 5 9 10 3" />
                    </svg>
                  )}
                </div>

                <p
                  className="text-[10px]
                             text-gray-400
                             font-medium
                             leading-relaxed
                             select-none"
                >
                  Saya menyetujui{" "}
                  <span className="text-[#008080] font-bold">
                    Syarat & Ketentuan
                  </span>{" "}
                  serta{" "}
                  <span className="text-[#008080] font-bold">
                    Kebijakan Privasi
                  </span>{" "}
                  Wisata Kahyangan.
                </p>
              </button>

              {/* REGISTER BUTTON */}
              <button
                type="button"
                disabled={loading}
                onClick={handleRegister}
                className="w-full
                           bg-[#008080]
                           text-white
                           rounded-[16px]
                           py-3.5 mt-1
                           text-[13px]
                           font-extrabold
                           hover:bg-[#005f5f]
                           transition-colors
                           active:scale-[0.98]
                           disabled:opacity-50"
              >
                {loading ? "Memproses..." : "Daftar Sekarang"}
              </button>
            </div>

            {/* LOGIN */}
            <div
              className="flex justify-center items-center
                         gap-1 mt-auto pt-5
                         border-t border-black/[0.06]"
              style={{ marginTop: "16px" }}
            >
              <span className="text-[11.5px] text-gray-400 font-medium">
                Sudah punya akun?
              </span>

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-[11.5px]
                           text-[#008080]
                           font-extrabold"
              >
                &nbsp;Masuk Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;
