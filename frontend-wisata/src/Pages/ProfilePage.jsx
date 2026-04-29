import { FiArrowLeft, FiMail, FiUser } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import ResponsiveImage from "../components/services/ResponsiveImage";
import { userData } from "../data/datahome";

const ProfilePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-28 md:pl-60">
      {/* HERO PROFILE */}
      <div className="relative h-[260px] md:h-[320px] bg-[#0a3d3d] overflow-hidden">
        <ResponsiveImage
          imageSet={userData.avatar}
          alt={userData.avatar.alt}
          className="w-full h-full object-cover opacity-70"
        />

        {/* gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        {/* back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-12 left-4 md:top-6 z-10 w-9 h-9 rounded-[12px] bg-white/15 border border-white/25 flex items-center justify-center"
        >
          <FiArrowLeft className="text-white text-base" />
        </button>

        {/* PROFILE CONTENT */}
        <div className="absolute bottom-0 left-0 right-0 p-5 z-10 flex items-end gap-4">
          {/* Avatar bulat */}
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-md">
            <ResponsiveImage
              imageSet={userData.avatar}
              alt={userData.avatar.alt}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Nama + greeting */}
          <div>
            <h1 className="text-[20px] md:text-[24px] font-extrabold text-white leading-tight">
              {userData.name}
            </h1>
            <p className="text-[12px] text-white/80 font-medium mt-1">
              {userData.greeting}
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
              <p className="text-[14px] font-bold text-gray-900">
                {userData.name}
              </p>
            </div>
          </div>

          {/* Email (dummy) */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-[#e0f2f1] flex items-center justify-center">
              <FiMail className="text-[#008080]" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400">Email</p>
              <p className="text-[14px] font-bold text-gray-900">
                samsul@email.com
              </p>
            </div>
          </div>

          {/* ID */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-[#e0f2f1] flex items-center justify-center">
              <FiUser className="text-[#008080]" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400">User ID</p>
              <p className="text-[14px] font-bold text-gray-900">USR-001</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <button className="w-full bg-[#008080] text-white rounded-[18px] py-4 text-[14px] font-extrabold flex items-center justify-center gap-2 hover:bg-[#005f5f] transition-colors active:scale-[0.98]">
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
