import { FiHome, FiCompass, FiUser, FiFileText } from "react-icons/fi";
import HeroSM from "../assets/Header.webp";
import HeroMD from "../assets/Header-1.webp";
import HeroLG from "../assets/Header-2.webp";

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

export const Datalogin = [
  {
    image: {
      alt: "Login Hero",
      webp: {
        sm: HeroSM,
        md: HeroMD,
        lg: HeroLG,
      },
      jpeg: {
        sm: HeroSM,
        md: HeroMD,
        lg: HeroLG,
      },
    },
  },
];
