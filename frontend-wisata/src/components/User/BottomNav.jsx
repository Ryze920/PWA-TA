import { navItems } from "../../data/dataNav";
import { useLocation, useNavigate } from "react-router-dom";

import ResponsiveImage from "../services/ResponsiveImage";
import DefaultAvatar from "../../Image/Default-Avatar.png";

import { getCurrentUser } from "../../utils/auth";

const khayanganLogo = "/pwa-192x192.png";

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentUser = getCurrentUser();

  const displayName = currentUser?.name || "Guest";
  const displayRole = currentUser ? "User Khayangan" : "Guest Khayangan";
  const avatarImage = currentUser?.avatar || DefaultAvatar;

  return (
    <>
      {/* MOBILE bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 px-4 pb-5 pt-2 z-50">
        <div className="bg-white/90 backdrop-blur-xl border border-black/[0.08] rounded-3xl flex items-center px-2 py-1.5 shadow-lg shadow-black/10">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <button
                key={index}
                onClick={() => navigate(item.path)}
                className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-2 rounded-[18px] transition-all duration-200
                  ${isActive ? "bg-[#008080] text-white" : "text-gray-400"}`}
              >
                <Icon className="text-lg" />

                <span
                  className={`text-[9px] font-semibold ${
                    isActive ? "text-white" : "text-gray-400"
                  }`}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* DESKTOP side nav */}
      <div className="hidden md:flex fixed left-0 top-0 h-full w-[220px] bg-white border-r border-black/[0.07] flex-col z-50">
        {/* Logo */}
        <div className="px-4 pt-6 pb-5 border-b border-black/[0.07]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-[12px] bg-[#008080] flex items-center justify-center flex-shrink-0 overflow-hidden">
              <img
                src={khayanganLogo}
                alt="Khayangan Logo"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <p className="text-[16px] font-extrabold text-[#008080] leading-tight">
                Wisataku
              </p>
              <p className="text-[10px] text-gray-400 font-medium">
                Negeri Khayangan
              </p>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-3 flex flex-col gap-1 overflow-y-auto">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <button
                key={index}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-2.5 w-full px-3 py-2.5 rounded-[14px] text-left transition-all duration-150
                  ${
                    isActive
                      ? "bg-[#e0f2f1] text-[#008080]"
                      : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
                  }`}
              >
                <div
                  className={`w-[34px] h-[34px] rounded-[10px] flex items-center justify-center flex-shrink-0 transition-all
                  ${
                    isActive
                      ? "bg-[#008080]/10 text-[#008080]"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  <Icon className="text-base" />
                </div>

                <span
                  className={`text-[13px] flex-1 ${
                    isActive ? "font-extrabold" : "font-semibold"
                  }`}
                >
                  {item.name}
                </span>

                {isActive && (
                  <div className="w-1.5 h-1.5 rounded-full bg-[#008080] flex-shrink-0" />
                )}
              </button>
            );
          })}
        </nav>

        {/* User profile at bottom */}
        <div
          className="px-3 pb-5 pt-3 border-t border-black/[0.07]"
          onClick={() => navigate(currentUser ? "/profile" : "/login")}
        >
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-[14px] bg-[#f6f7f9] cursor-pointer hover:bg-[#e0f2f1] transition-colors">
            <ResponsiveImage
              imageSet={avatarImage}
              alt={displayName}
              className="w-11 h-11 rounded-[14px] border-2 border-white/30 object-cover flex-shrink-0"
            />

            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-bold text-gray-800 truncate">
                {displayName}
              </p>
              <p className="text-[10px] text-gray-400">{displayRole}</p>
            </div>

            <svg
              className="w-3.5 h-3.5 text-gray-400 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

export default BottomNav;
