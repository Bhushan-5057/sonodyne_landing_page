import { FiAward, FiCpu, FiMapPin, FiRadio } from "react-icons/fi";
import type { Feature, Product, Testimonial } from "@/types";

export const navItems = [
  "Products",
  "Sonoguide",
  "Sonodyne Store",
  "Preference",
  "Where to Buy",
  "50 Years of Sonodyne",
  "Tech Support",
  "Contact Us"
];

export const products: Product[] = [
  {
    title: "Reference Monitors",
    category: "Studio precision",
    image: "/assets/sonodyne.png",
    accent: "from-royal/70"
  },
  {
    title: "Home Theatre",
    category: "Cinematic scale",
    image: "/assets/sonodyne2.jpg",
    accent: "from-ink/70"
  },
  {
    title: "Wireless Systems",
    category: "Modern listening",
    image: "/assets/sonodyne3.png",
    accent: "from-electric/70"
  },
  {
    title: "Install Audio",
    category: "Architectural sound",
    image: "/assets/sonodyne4.png",
    accent: "from-royal/65"
  },
  {
    title: "Hi-Fi Speakers",
    category: "Elegant power",
    image: "/assets/sonodyne5.jpg",
    accent: "from-obsidian/70"
  }
];

export const trendingFeatures = [
  "High output transducer architecture",
  "Rich low-frequency extension with studio control",
  "Built for immersive living rooms, studios, and venues",
  "Indian engineering tuned for global listening standards"
];

export const features: Feature[] = [
  {
    title: "Premium Quality",
    description: "Meticulous acoustic tuning, durable finishes, and long-life components made for daily listening.",
    icon: FiAward
  },
  {
    title: "Made in India",
    description: "Designed and engineered with a deep understanding of Indian spaces, music, and performance needs.",
    icon: FiMapPin
  },
  {
    title: "Studio Grade Audio",
    description: "Clarity, imaging, and headroom inspired by professional monitoring environments.",
    icon: FiRadio
  },
  {
    title: "Innovation Since 1970",
    description: "Five decades of speaker craft refined with modern DSP, materials, and manufacturing.",
    icon: FiCpu
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Arjun Mehta",
    role: "Mix Engineer",
    quote: "The imaging is precise, the low end feels honest, and the system disappears when the music starts.",
    rating: 5
  },
  {
    name: "Naina Kapoor",
    role: "Interior Architect",
    quote: "Sonodyne brings serious sound without visually overpowering a premium living space.",
    rating: 5
  },
  {
    name: "Rohit Sen",
    role: "Home Cinema Enthusiast",
    quote: "The scale, detail, and punch are exactly what I wanted from a modern Indian audio brand.",
    rating: 5
  }
];

export const clientLogos = [
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client38_Dunkin%20Donuts.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client55_Chilis.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client29_Raymond.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client54_DRDO.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client6_Royal%20Enfield.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client65_scotch%20soda.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client2_Senco.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client66_Shoppers%20Stop.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client68_Speciality%20restaurants.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client79_Tacobell.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client6_The%20oberoi.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client94_Van%20Huesen.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client42_westside.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client8_Lifestyle.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client21_SVF.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client86_Homecentre.jpg",
  "https://sonodyneimage.s3.ap-south-1.amazonaws.com/banner/74_client79_KFC.jpg"
];
