import ResponsiveImage from "../services/ResponsiveImage";
import { useNavigate } from "react-router-dom";
import { FiMapPin } from "react-icons/fi";

const TicketCard = ({ ticket }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/detail/ticket/${ticket.id}`)}
      className="min-w-[148px] bg-white rounded-[20px] overflow-hidden border border-black/[0.07] flex-shrink-0 snap-center cursor-pointer active:scale-[0.97] transition-transform"
    >
      <ResponsiveImage
        imageSet={ticket.image}
        alt={ticket.image.alt}
        className="w-full h-[110px] object-cover"
      />
      <div className="p-2.5 pb-3">
        <div className="flex justify-between items-start gap-1">
          <div className="min-w-0">
            <p className="text-[13px] font-bold text-gray-900 truncate">
              {ticket.title}
            </p>
            <p className="text-[11px] text-gray-400 truncate mt-0.5">
              <FiMapPin className="inline-block mr-1" /> {ticket.location}
            </p>
          </div>
          {ticket.isHot && (
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-lg bg-red-50 text-red-700 flex-shrink-0">
              Hot
            </span>
          )}
        </div>

        <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-50">
          <p className="text-[12px] font-extrabold text-[#008080]">
            Rp {ticket.price.toLocaleString("id-ID")}
          </p>
          <button className="bg-[#008080] text-white text-[10px] font-bold px-2.5 py-1.5 rounded-xl">
            Detail
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
