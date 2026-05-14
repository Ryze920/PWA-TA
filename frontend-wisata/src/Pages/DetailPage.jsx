import { useParams } from "react-router-dom";
import { bannerData, ticketPackages, adDestinations } from "../data/datahome";
import { eateriesData } from "../data/jelajahidata";
import { useEffect, useState } from "react";
import LoadingScreen from "../components/services/LoadingScreen";

import TicketDetail from "../components/DetailCard/TicketDetail";
import DestinationDetail from "../components/DetailCard/DestinationDetail";
import BannerDetail from "../components/DetailCard/BannerDetail";
import JelajahDetail from "../components/DetailCard/JelajahDetail";

const DetailPage = () => {
  const { type, id } = useParams();
  const [loading, setLoading] = useState(true);

  // Loading simulation
  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 20000); // simulasi delay API

    return () => clearTimeout(timer);
  }, []);

  const dataMap = {
    ticket: ticketPackages,
    destination: adDestinations,
    banner: bannerData,
    jelajah: eateriesData,
  };

  const data = dataMap[type]?.find((item) => item.id === Number(id));

  if (loading) return <LoadingScreen text="Memuat detail..." />;
  if (!data) return <div>Data tidak ditemukan</div>;

  // 🔥 COMPONENT MAPPING
  const componentMap = {
    ticket: <TicketDetail data={data} />,
    destination: <DestinationDetail data={data} />,
    banner: <BannerDetail data={data} />,
    jelajah: <JelajahDetail data={data} />,
  };

  return componentMap[type] || <div>Type tidak valid</div>;
};

export default DetailPage;
