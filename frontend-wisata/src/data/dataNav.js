import { FiHome, FiCompass, FiUser, FiFileText } from "react-icons/fi";

export const navItems = [
  {
    name: "Home",
    icon: FiHome,
    path: "/",
  },
  {
    name: "Pesanan",
    icon: FiFileText, // ✅ ganti dari FiTicket
    path: "/pesanan",
  },
  {
    name: "Jelajah",
    icon: FiCompass,
    path: "/jelajahi",
  },
  {
    name: "Account",
    icon: FiUser,
    path: "/profile",
  },
];
