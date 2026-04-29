import { useParams } from "react-router-dom";
import { bannerData, ticketPackages, adDestinations } from "../data/datahome";

import TicketDetail from "../components/DetailCard/TicketDetail";
import DestinationDetail from "../components/DetailCard/DestinationDetail";
import BannerDetail from "../components/DetailCard/BannerDetail";

const DetailPage = () => {
  const { type, id } = useParams();

  const dataMap = {
    ticket: ticketPackages,
    destination: adDestinations,
    banner: bannerData,
  };

  const data = dataMap[type]?.find((item) => item.id === Number(id));

  if (!data) return <div>Data tidak ditemukan</div>;

  // 🔥 COMPONENT MAPPING
  const componentMap = {
    ticket: <TicketDetail data={data} />,
    destination: <DestinationDetail data={data} />,
    banner: <BannerDetail data={data} />,
  };

  return componentMap[type] || <div>Type tidak valid</div>;
};

export default DetailPage;
