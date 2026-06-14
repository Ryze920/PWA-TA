import ResponsiveImage from "../services/ResponsiveImage";
import { FiChevronRight } from "react-icons/fi";
import { FiMapPin } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const DestinationCard = ({ destination }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/detail/destination/${destination.id}`)}
      className="flex gap-3 bg-white rounded-[20px] p-3 border border-black/[0.07] cursor-pointer active:scale-[0.98] transition-transform items-center"
    >
      <ResponsiveImage
        imageSet={destination.image}
        alt={destination.image?.alt || destination.title || "Destination Image"}
        className="w-[72px] h-[72px] rounded-2xl object-cover flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-gray-900 truncate">
          {destination.title}
        </p>
        <p className="text-[11px] text-gray-400 mt-0.5 truncate">
          <FiMapPin className="inline-block mr-1" /> {destination.location}
        </p>
      </div>
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        <p className="text-sm font-extrabold text-[#008080]">
          Rp {destination.price.toLocaleString("id-ID")}
        </p>
        <div className="w-7 h-7 rounded-[10px] bg-[#e0f2f1] flex items-center justify-center">
          <FiChevronRight className="w-3.5 h-3.5 text-[#008080]" />
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
