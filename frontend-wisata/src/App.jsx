import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import OrderForm from "./components/OrderForm";
import AdminScan from "./components/AdminScan"; // Kita akan buat ini sebentar lagi

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
        {/* Navbar Sederhana */}
        <nav className="bg-blue-600 p-4 text-white shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="font-bold text-lg">Wisata App</h1>
            <div className="space-x-4 text-sm">
              <Link to="/" className="hover:underline">
                Beli Tiket
              </Link>
              <Link
                to="/admin"
                className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100"
              >
                Mode Admin
              </Link>
            </div>
          </div>
        </nav>

        {/* Konten Halaman */}
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<OrderForm />} />
            <Route path="/admin" element={<AdminScan />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
