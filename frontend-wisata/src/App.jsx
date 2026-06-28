// src/App.jsx
import { BrowserRouter as Router } from "react-router-dom";
import { useEffect } from "react";
import AppRoutes from "./routes/AppRoutes";
import PWAInstallPrompt from "./components/User/PWAInstallPrompt";
import { initDB } from "./services/cacheService";

function App() {
  useEffect(() => {
    // Initialize IndexedDB for caching
    initDB()
      .then(() => {
        console.log("IndexedDB initialized successfully");
      })
      .catch((error) => {
        console.warn("Failed to initialize IndexedDB:", error);
      });
  }, []);

  return (
    <Router>
      <AppRoutes />

      <PWAInstallPrompt />
    </Router>
  );
}

export default App;
