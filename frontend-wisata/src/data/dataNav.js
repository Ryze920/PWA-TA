import { FiHome, FiCompass, FiUser, FiFileText } from "react-icons/fi";
import HeroSM from "../assets/Header.webp";
import HeroMD from "../assets/Header-1.webp";
import HeroLG from "../assets/Header-2.webp";
import { FaWhatsapp } from "react-icons/fa";

export const navItems = [
  {
    name: "Home",
    icon: FiHome,
    path: "/",
  },
  {
    name: "Pesanan",
    icon: FiFileText,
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
  {
    name: "Contact Us",
    icon: FaWhatsapp,
    path: "/contact",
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
