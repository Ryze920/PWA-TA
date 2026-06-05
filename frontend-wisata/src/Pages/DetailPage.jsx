import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import LoadingScreen from "../components/services/LoadingScreen";

import TicketDetail from "../components/DetailCard/TicketDetail";
import DestinationDetail from "../components/DetailCard/DestinationDetail";
import BannerDetail from "../components/DetailCard/BannerDetail";
import JelajahDetail from "../components/DetailCard/JelajahDetail";

import { ticketApi } from "../services/ticketApi";
import { destinationApi } from "../services/destinationApi";
import { bannerApi } from "../services/bannerApi";
import { jelajahiApi } from "../services/jelajahiApi";

const DetailPage = () => {
  const { type, id } = useParams();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        setError("");
        setData(null);

        let result = null;

        if (type === "ticket") {
          result = await ticketApi.getById(id);
        } else if (type === "destination") {
          result = await destinationApi.getById(id);
        } else if (type === "banner") {
          result = await bannerApi.getById(id);
        } else if (type === "jelajah" || type === "jelajahi") {
          result = await jelajahiApi.getById(id);
        } else {
          setError("Type detail tidak valid");
          return;
        }

        setData(result);
      } catch (err) {
        console.error("Gagal mengambil detail:", err);
        setError(err.response?.data?.message || "Gagal mengambil detail data");
      } finally {
        setLoading(false);
      }
    };

    if (type && id) {
      fetchDetail();
    }
  }, [type, id]);

  if (loading) {
    return <LoadingScreen text="Memuat detail..." />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white rounded-2xl shadow-sm p-6 text-center max-w-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            Detail tidak ditemukan
          </h2>
          <p className="text-sm text-gray-500">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        Data tidak ditemukan
      </div>
    );
  }

  const componentMap = {
    ticket: <TicketDetail data={data} />,
    destination: <DestinationDetail data={data} />,
    banner: <BannerDetail data={data} />,
    jelajah: <JelajahDetail data={data} />,
    jelajahi: <JelajahDetail data={data} />,
  };

  return componentMap[type] || <div>Type tidak valid</div>;
};

export default DetailPage;
