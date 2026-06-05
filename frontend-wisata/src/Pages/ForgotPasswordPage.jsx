// src/Pages/ForgotPasswordPage.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiEye, FiEyeOff } from "react-icons/fi";

import { authApi } from "../services/authApi";
import LoadingScreen from "../components/services/LoadingScreen";
import ResponsiveImage from "../components/services/ResponsiveImage";
import { Datalogin } from "../data/dataNav";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [form, setForm] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [resetToken, setResetToken] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const requestOtp = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      alert("Format email tidak valid");
      return;
    }

    try {
      setLoading(true);

      const res = await authApi.forgotPassword({
        email: form.email,
      });

      alert(res.message || "OTP dikirim ke email");
      setStep(2);
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.response?.data?.errors?.[0]?.msg ||
          "Gagal mengirim OTP",
      );
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!form.otp || form.otp.length !== 6) {
      alert("OTP harus 6 digit");
      return;
    }

    try {
      setLoading(true);

      const res = await authApi.verifyResetOtp({
        email: form.email,
        otp: form.otp,
      });

      setResetToken(res.data.resetToken);
      alert("OTP valid");
      setStep(3);
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.response?.data?.errors?.[0]?.msg ||
          "OTP tidak valid",
      );
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    if (form.newPassword.length < 6) {
      alert("Password minimal 6 karakter");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      alert("Konfirmasi password tidak cocok");
      return;
    }

    try {
      setLoading(true);

      const res = await authApi.resetPassword({
        resetToken,
        newPassword: form.newPassword,
        confirmPassword: form.confirmPassword,
      });

      alert(res.message || "Password berhasil diubah");
      navigate("/login", { replace: true });
    } catch (error) {
      alert(
        error.response?.data?.message ||
          error.response?.data?.errors?.[0]?.msg ||
          "Gagal reset password",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <LoadingScreen text="Memproses..." />}

      <div
        className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans]
                   flex flex-col md:items-center md:justify-center md:p-8"
      >
        <div
          className="flex flex-col min-h-screen md:min-h-0 md:w-full md:max-w-md
                     md:rounded-[32px] md:overflow-hidden
                     md:shadow-2xl md:shadow-teal-900/10 bg-white"
        >
          <div className="relative h-[220px] flex-shrink-0 overflow-hidden">
            <ResponsiveImage
              imageSet={Datalogin[0].image}
              alt="Forgot Password Hero"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="absolute top-10 left-4 w-9 h-9 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center"
            >
              <FiArrowLeft className="text-white" />
            </button>

            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-xs font-bold text-white/70 uppercase tracking-widest">
                Account Recovery
              </p>
              <h1 className="text-2xl font-extrabold text-white mt-1">
                Lupa Password?
              </h1>
            </div>
          </div>

          <div className="px-5 py-6 flex-1">
            <div className="flex items-center gap-2 mb-6">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className={`flex-1 h-2 rounded-full ${
                    step >= item ? "bg-[#008080]" : "bg-gray-200"
                  }`}
                />
              ))}
            </div>

            {step === 1 && (
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  Masukkan email akun
                </h2>

                <p className="text-xs text-gray-400 mt-1 mb-5">
                  Kami akan mengirim kode OTP ke email yang terdaftar.
                </p>

                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-[#f6f7f9] rounded-[14px] px-4 py-3.5 text-[13px] font-medium text-gray-800 outline-none focus:border-[#008080] border-[1.5px] border-transparent focus:bg-white transition-colors"
                />

                <button
                  type="button"
                  onClick={requestOtp}
                  className="w-full mt-4 bg-[#008080] text-white rounded-[16px] py-3.5 text-[13px] font-extrabold hover:bg-[#005f5f] active:scale-[0.98] transition"
                >
                  Kirim OTP
                </button>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  Masukkan OTP
                </h2>

                <p className="text-xs text-gray-400 mt-1 mb-5">
                  Kode OTP dikirim ke {form.email}
                </p>

                <input
                  name="otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="6 digit OTP"
                  value={form.otp}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");

                    setForm((prev) => ({
                      ...prev,
                      otp: value,
                    }));
                  }}
                  className="w-full bg-[#f6f7f9] rounded-[14px] px-4 py-3.5 text-center tracking-[8px] text-[20px] font-black text-gray-800 outline-none focus:border-[#008080] border-[1.5px] border-transparent focus:bg-white transition-colors"
                />

                <button
                  type="button"
                  onClick={verifyOtp}
                  className="w-full mt-4 bg-[#008080] text-white rounded-[16px] py-3.5 text-[13px] font-extrabold hover:bg-[#005f5f] active:scale-[0.98] transition"
                >
                  Verifikasi OTP
                </button>

                <button
                  type="button"
                  onClick={requestOtp}
                  className="w-full mt-3 text-[#008080] text-xs font-extrabold"
                >
                  Kirim ulang OTP
                </button>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">
                  Buat password baru
                </h2>

                <p className="text-xs text-gray-400 mt-1 mb-5">
                  Gunakan password baru untuk login berikutnya.
                </p>

                <div className="relative mb-3">
                  <input
                    name="newPassword"
                    type={showPwd ? "text" : "password"}
                    placeholder="Password baru"
                    value={form.newPassword}
                    onChange={handleChange}
                    className="w-full bg-[#f6f7f9] rounded-[14px] px-4 py-3.5 pr-11 text-[13px] font-medium text-gray-800 outline-none focus:border-[#008080] border-[1.5px] border-transparent focus:bg-white transition-colors"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPwd ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                <div className="relative">
                  <input
                    name="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Konfirmasi password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    className="w-full bg-[#f6f7f9] rounded-[14px] px-4 py-3.5 pr-11 text-[13px] font-medium text-gray-800 outline-none focus:border-[#008080] border-[1.5px] border-transparent focus:bg-white transition-colors"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showConfirm ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={resetPassword}
                  className="w-full mt-4 bg-[#008080] text-white rounded-[16px] py-3.5 text-[13px] font-extrabold hover:bg-[#005f5f] active:scale-[0.98] transition"
                >
                  Simpan Password Baru
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPasswordPage;
