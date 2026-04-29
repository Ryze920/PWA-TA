import {
  userData,
  bannerData,
  ticketPackages,
  adDestinations,
} from "../data/datahome";
import Banner from "../components/User/Banner";
import TicketCard from "../components/User/TicketCard";
import DestinationCard from "../components/User/DestinationCard";
import { FiBell } from "react-icons/fi";
import ResponsiveImage from "../components/services/ResponsiveImage";
import DefaultAvatar from "../Image/Default-Avatar.png";

const HomePage = () => {
  const isGuest = !userData || !userData.name;
  const displayName = isGuest ? "Guest" : userData.name;
  const displayGreeting = isGuest ? "Silakan eksplor 👀" : userData.greeting;

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-[Plus_Jakarta_Sans] pb-28 md:pb-0 md:pl-[220px]">
      {/* HEADER — jadi card di desktop, full-bleed di mobile */}
      <div
        className="bg-[#008080] pt-11 pb-20 px-5 relative overflow-hidden
                      md:mx-6 md:mt-6 md:rounded-[20px] md:pt-6 md:pb-6 md:px-6"
      >
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/[0.06]" />
        <div className="absolute -bottom-8 left-6 w-20 h-20 rounded-full bg-white/[0.04]" />

        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-3">
            <ResponsiveImage
              imageSet={userData?.avatar || DefaultAvatar}
              alt={userData?.alt || "Avatar"}
              className="w-11 h-11 rounded-[14px] border-2 border-white/30 object-cover"
            />
            <div>
              <p className="text-[11px] text-white/70 font-medium">
                Siap Berlibur 😎
              </p>
              <h1 className="text-[18px] md:text-[20px] font-extrabold text-white leading-tight">
                Hi, {displayName}!
              </h1>
              <div className="inline-flex items-center gap-1 mt-1 bg-white/14 border border-white/18 rounded-full px-2.5 py-1">
                <span className="text-[10px] text-yellow-400 font-700">
                  🎯 {displayGreeting}
                </span>
              </div>
            </div>
          </div>

          <button className="w-10 h-10 rounded-[13px] bg-white/14 border border-white/20 flex items-center justify-center relative">
            <FiBell className="w-4 h-4 text-white" />
            <span className="absolute top-[7px] right-[7px] w-[7px] h-[7px] bg-yellow-400 rounded-full border-[1.5px] border-[#008080]" />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div
        className="px-4 -mt-12 relative z-10 space-y-6
                      md:px-6 md:mt-4 md:space-y-5"
      >
        <Banner banners={bannerData} />

        {/* Tiket Paket */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-[15px] font-extrabold text-gray-900">
              Tiket Paket 🎟️
            </h2>
            <button className="text-[11px] font-bold text-[#008080] bg-[#e0f2f1] px-3 py-1.5 rounded-full">
              Lihat Semua
            </button>
          </div>
          {/* Mobile: horizontal scroll | Desktop: 3-col grid */}
          <div
            className="flex gap-3 overflow-x-auto pb-1 hide-scrollbar snap-x snap-mandatory
                          md:grid md:grid-cols-3 md:overflow-visible md:snap-none"
          >
            {ticketPackages.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        </div>

        {/* Destinasi Lain */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-[15px] font-extrabold text-gray-900">
              Destinasi Lain 🗺️
            </h2>
            <button className="text-[11px] font-bold text-[#008080] bg-[#e0f2f1] px-3 py-1.5 rounded-full">
              Lihat Semua
            </button>
          </div>
          {/* Mobile: stack | Desktop: 2-col grid */}
          <div className="flex flex-col gap-3 md:grid md:grid-cols-2">
            {adDestinations.map((ad) => (
              <DestinationCard key={ad.id} destination={ad} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
