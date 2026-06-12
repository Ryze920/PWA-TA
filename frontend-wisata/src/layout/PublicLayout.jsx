import { Outlet } from "react-router-dom";
import BottomNav from "../components/User/BottomNav";

const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* CONTENT PAGE */}
      <div className="container mx-auto pb-24">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
};

export default PublicLayout;
