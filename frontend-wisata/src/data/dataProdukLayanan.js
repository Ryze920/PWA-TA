// src/data/dataProdukLayanan.js
import { BsTicketPerforated } from "react-icons/bs";
import { GiJeep, GiCastle, GiPegasus } from "react-icons/gi";
import {
  MdOutlineDirectionsBus,
  MdOutlineCelebration,
  MdForest,
} from "react-icons/md";
import { FiCloud, FiPhoneCall, FiMail, FiMapPin } from "react-icons/fi";

import TiketImg from "../assets/Kastil.webp";
import ShuttleImg from "../assets/Shuttle.jpeg";
import JeepImg from "../assets/AboutUs3.webp";
import EventImg from "../assets/LautanAwan.webp";

import AboutUs1 from "../assets/Kastil.webp";
import AboutUs2 from "../assets/LautanAwan.webp";
import AboutUs4 from "../assets/AboutUs3.webp";

// ── KATEGORI PRODUK & LAYANAN ──
export const categories = [
  {
    id: "tiket",
    label: "Tiket Masuk",
    icon: BsTicketPerforated,
    iconSize: 24,
  },
  {
    id: "Destinasi",
    label: "Destinasi Wisata",
    icon: MdOutlineDirectionsBus,
    iconSize: 14,
  },
  {
    id: "event",
    label: "Event",
    icon: MdOutlineCelebration,
    iconSize: 14,
  },
];

// ── DAFTAR PRODUK & LAYANAN ──
export const products = [
  {
    id: 1,
    category: "tiket",
    badge: "Tiket Reguler",
    badgeIcon: BsTicketPerforated,
    image: TiketImg,
    title: "Tiket Masuk Agrowisata Negeri Kahyangan",
    priceLabel: null,
    priceLines: [
      { label: "Weekday", value: "Rp 20.000 / orang" },
      { label: "Weekend", value: "Rp 25.000 / orang" },
    ],
    desc: "Nikmati pengalaman wisata alam dengan panorama pegunungan, spot foto ikonik, serta berbagai fasilitas wisata keluarga yang cocok untuk segala usia.",
    facilities: [
      "Gapura Castle Negeri Kahyangan",
      "Istana Negeri Kahyangan",
      "Kahyangan Sky Bridge",
      "Area Foto",
      "Area Parkir",
      "Toilet",
      "Mushola",
    ],
    ctaLabel: "Pesan Sekarang",
    ctaType: "order",
    ctaHref: "/",
  },
  {
    id: 2,
    category: "Destinasi",
    badge: "Layanan Transportasi",
    badgeIcon: MdOutlineDirectionsBus,
    image: ShuttleImg,
    title: "Shuttle Wisata Negeri Kahyangan",
    priceLabel: "Harga menyesuaikan paket",
    priceLines: null,
    desc: "Layanan shuttle wisata untuk memudahkan pengunjung menuju berbagai titik destinasi di kawasan Negeri Kahyangan secara nyaman dan aman.",
    facilities: [
      "Kendaraan Shuttle",
      "Driver",
      "Perjalanan Aman",
      "Cocok untuk Keluarga",
    ],
    ctaLabel: "Pesan Sekarang",
    ctaType: "order",
    ctaHref: "/",
  },
  {
    id: 3,
    category: "Destinasi",
    badge: "Rekreasi Petualangan",
    badgeIcon: GiJeep,
    image: JeepImg,
    title: "Jeep Adventure Negeri Kahyangan",
    priceLabel: "Rekreasi Petualangan",
    priceLines: null,
    desc: "Rasakan sensasi menjelajahi kawasan Negeri Kahyangan dan sekitar menggunakan Jeep Adventure dengan rute pegunungan yang menawarkan panorama alam terbaik.",
    facilities: [
      "Driver Profesional",
      "Kendaraan Jeep",
      "Dokumentasi Foto",
      "Spot Foto Alam",
    ],
    ctaLabel: "Pesan Sekarang",
    ctaType: "order",
    ctaHref: "/",
  },
  {
    id: 4,
    category: "event",
    badge: "Paket Banner",
    badgeIcon: MdOutlineCelebration,
    image: EventImg,
    title: "Festival Negeri Kahyangan",
    priceLabel: "Event Berkala",
    priceLines: null,
    desc: "Nikmati berbagai event spesial, festival budaya, hiburan, dan promo menarik yang diadakan secara berkala di Agrowisata Negeri Kahyangan. Event ini menampilkan berbagai tarian tradisional dan pertunjukan seni lokal, dengan akses masuk ke wisata sekaligus pertunjukan seni yang ditampilkan pada paket banner.",
    facilities: ["Pertunjukan Seni", "Kuliner", "Spot Foto", "Hiburan"],
    ctaLabel: "Pesan Sekarang",
    ctaType: "order",
    ctaHref: "/",
  },
];

// ── PROFIL USAHA (About Us) ──
export const businessProfile = {
  namaUsaha: "Wisata Negeri Kahyangan",
  desaPengelola: "Pemerintah Desa Wonolelo",
  tahunBerdiri: "2022",
  penanggungJawab: "Supri",
  kontakPenanggungJawab: "+62 815 1071 0464",
};

// ── DAYA TARIK / HIGHLIGHTS ──
export const highlights = [
  {
    icon: GiCastle,
    iconSize: 22,
    title: "Kastil Eropa",
    desc: "Bangunan unik bergaya kerajaan Eropa yang megah",
  },
  {
    icon: GiPegasus,
    iconSize: 22,
    title: "Patung Kuda Putih",
    desc: "Dilengkapi kereta kencana yang mewah dan ikonik",
  },
  {
    icon: FiCloud,
    iconSize: 22,
    title: "Lautan Kabut",
    desc: "Fenomena alam kabut pegunungan yang memukau",
  },
  {
    icon: MdForest,
    iconSize: 22,
    title: "Alam Pegunungan",
    desc: "Panorama hijau perbukitan Magelang yang asri",
  },
];

// ── GALERI DOKUMENTASI ──
export const galleryData = [
  {
    id: 1,
    title: "Benteng Kahyangan",
    image: AboutUs1,
    span: "col-span-2 h-40 md:h-48",
  },
  {
    id: 2,
    title: "Lautan Awan",
    image: AboutUs2,
    span: "col-span-1 h-72 md:h-80 row-span-2",
  },
  {
    id: 4,
    title: "Skybridge",
    image: AboutUs4,
    span: "col-span-3 md:col-span-2 h-44 md:h-40",
  },
];

// ── KONTAK ──
export const contactInfo = [
  {
    type: "phone",
    icon: FiPhoneCall,
    label: "Telepon",
    value: "+62 815 1071 0464",
    href: "https://wa.me/6281510710464",
  },
  {
    type: "email",
    icon: FiMail,
    label: "Email",
    value: "negerikahyangan20@gmail.com",
    href: "mailto:negerikahyangan20@gmail.com",
  },
  {
    type: "address",
    icon: FiMapPin,
    label: "Alamat",
    value: "Surodadi, Wonolelo, Sawangan, Kabupaten Magelang, Jawa Tengah",
    href: null,
  },
];
