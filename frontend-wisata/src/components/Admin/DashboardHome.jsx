const DashboardHome = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
        <h3 className="text-gray-500 text-sm">Total Tiket Terjual</h3>
        <p className="text-3xl font-bold text-gray-800 mt-2">1,240</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
        <h3 className="text-gray-500 text-sm">Pendapatan Hari Ini</h3>
        <p className="text-3xl font-bold text-gray-800 mt-2">Rp 4.5M</p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-purple-500">
        <h3 className="text-gray-500 text-sm">Iklan Aktif</h3>
        <p className="text-3xl font-bold text-gray-800 mt-2">8</p>
      </div>
    </div>
  );
};
export default DashboardHome;
