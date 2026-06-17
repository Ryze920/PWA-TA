// src/App.jsx
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import PWAInstallPrompt from "./components/User/PWAInstallPrompt";

function App() {
  return (
    <Router>
      <AppRoutes />

       <PWAInstallPrompt />
    </Router>
  );
}

export default App;
