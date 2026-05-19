export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductComparison = {
  name: string;
  mrp: string;
  frequency: string;
  channels: string;
  interface: string;
  dimensions: string;
  weight: string;
};

export type ProductDetail = {
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  image: string;
  price?: string;
  badge: string;
  highlights: string[];
  specs: ProductSpec[];
  inTheBox: string[];
  comparison?: ProductComparison[];
};

export const productCatalog: ProductDetail[] = [
  {
    slug: "sama-7000",
    name: "SAMA 7000",
    category: "Soundbar",
    subtitle: "5.1.2 Dolby Atmos soundbar system",
    description:
      "A powerful soundbar and wireless subwoofer system designed for immersive films, clear dialogue, and room-filling dynamics. SAMA 7000 extends Sonodyne's home cinema idea into a larger 5.1.2 configuration with upward-firing height channels and a high-excursion 10 inch wireless subwoofer.",
    image: "/assets/sonodyne6.png",
    price: "MRP Rs. 74,999",
    badge: "New product",
    highlights: [
      "5.1.2 surround sound with Dolby Atmos",
      "Dedicated upward-firing height channel with four drivers",
      "Very powerful wireless 10 inch subwoofer",
      "Excellent dialogue clarity for films and OTT content",
      "Immersive soundscape with strong dynamics",
      "HDMI eARC with 4K Dolby Vision passthrough",
    ],
    specs: [
      { label: "System frequency response", value: "32Hz - 20kHz (-10dB)" },
      {
        label: "Soundbar transducers",
        value:
          "5 high definition full range drivers for LCR and side surrounds, 2 x 2 inch woofers, 2 x 19mm dome tweeters for height channels",
      },
      { label: "Wireless subwoofer", value: "1 x high excursion 10 inch driver, 90W RMS" },
      { label: "Amplifier channels", value: "5.1.2" },
      { label: "Amplifier type", value: "Class D" },
      { label: "Soundbar power output", value: "30W RMS x 7" },
      { label: "Inputs", value: "HDMI, Optical, AUX, Bluetooth" },
      { label: "HDMI input/output", value: "1/1 eARC audio return channel" },
      { label: "HDMI support", value: "4K/60P/YUV4:4:4, HDR, Dolby Vision, HLG, HDCP 2.3, HDMI CEC" },
      { label: "Audio formats", value: "Dolby Digital, Dolby Digital Plus, Dolby TrueHD" },
      { label: "Bluetooth", value: "SBC codec, A2DP 1.4 profile, Bluetooth 5.4" },
      { label: "Power consumption", value: "Soundbar 60W approx., wireless subwoofer 40W approx." },
      { label: "Wall mountable", value: "Yes" },
      { label: "Soundbar dimensions", value: "1100mm x 66mm x 130mm" },
      { label: "Subwoofer dimensions", value: "200mm x 400mm x 454mm" },
      { label: "Weight", value: "Soundbar 5.3kg, wireless subwoofer 13kg" },
    ],
    inTheBox: [
      "1 x soundbar",
      "1 x wireless subwoofer",
      "1 x remote control",
      "2 x AAA batteries for remote control",
      "1 x HDMI cable, 1.5m",
      "2 x AC power cord",
      "Owner's manual",
      "Mounting screws and wall plug",
      "Mounting template",
    ],
    comparison: [
      {
        name: "SAMA 7000",
        mrp: "Rs. 74,999",
        frequency: "32Hz - 20kHz (-10dB)",
        channels: "5.1.2",
        interface: "HDMI, Optical, AUX, Bluetooth",
        dimensions: "Bar 1100 x 66 x 130mm, Sub 200 x 400 x 454mm",
        weight: "Bar 5.3kg, Sub 13kg",
      },
      {
        name: "JBL Bar 800",
        mrp: "Rs. 99,999",
        frequency: "35Hz - 20kHz (-6dB)",
        channels: "5.1.2",
        interface: "HDMI, Optical, AUX, Bluetooth, Wi-Fi, USB",
        dimensions: "Bar 884 x 56 x 120mm, Sub 305 x 440 x 305mm",
        weight: "Bar 3.4kg, Sub 10kg",
      },
      {
        name: "Bose Smart Soundbar 900 + Bass Module 500",
        mrp: "Rs. 104,900 + Rs. 39,900",
        frequency: "20Hz - 20kHz",
        channels: "5.1.2",
        interface: "HDMI, Optical, AUX, Bluetooth, Wi-Fi, USB",
        dimensions: "Bar 1045 x 58.1 x 107mm, Sub 254 x 241 x 254mm",
        weight: "Bar 5.75kg, Sub 5kg",
      },
      {
        name: "Sonos Arc + Sonos Sub Mini",
        mrp: "Rs. 48,999",
        frequency: "47Hz - 19.9kHz",
        channels: "5.1.2",
        interface: "HDMI, Optical, AUX, Bluetooth, Wi-Fi, USB",
        dimensions: "Bar 1142 x 87 x 116mm, Sub 305 x 230 x 230mm",
        weight: "Bar 6kg, Sub 6.35kg",
      },
    ],
  },
  {
    slug: "sama-5000",
    name: "SAMA 5000",
    category: "Soundbar",
    subtitle: "Dolby Atmos soundbar system",
    description:
      "A compact Sonodyne soundbar system built around power, clarity, and immersion for simple home cinema installation.",
    image: "/assets/sonodyne6.png",
    price: "Rs. 26,999",
    badge: "In focus",
    highlights: ["Dolby Atmos soundbar", "Wireless subwoofer", "HDMI eARC", "Compact home theatre setup"],
    specs: [
      { label: "System frequency response", value: "35Hz - 20kHz (-10dB)" },
      { label: "Channels", value: "3.1" },
      { label: "Inputs", value: "HDMI, Optical, AUX, Bluetooth" },
      { label: "Dimensions", value: "Soundbar 880 x 66 x 130mm, Subwoofer 238 x 350 x 238mm" },
    ],
    inTheBox: ["Soundbar", "Subwoofer", "Remote control", "2 x power cables", "HDMI cable"],
  },
  {
    slug: "antara-g2",
    name: "Antara G2",
    category: "Wireless",
    subtitle: "Portable high-fidelity Bluetooth system",
    description:
      "A compact wireless speaker for refined everyday listening, tuned for clarity and a surprisingly confident low end.",
    image: "/assets/sonodyne7.jpg",
    badge: "Wireless",
    highlights: ["Portable form factor", "High-fidelity stereo tuning", "Bluetooth convenience", "Elegant home-friendly design"],
    specs: [
      { label: "Output power", value: "40W" },
      { label: "Frequency response", value: "60Hz - 20kHz" },
      { label: "Net weight", value: "1.5kg" },
      { label: "Dimensions", value: "250 x 86 x 98mm" },
    ],
    inTheBox: ["Wireless speaker", "Power accessories", "Documentation"],
  },
  {
    slug: "alaap-g2",
    name: "Alaap G2",
    category: "Wireless",
    subtitle: "80W wireless music system",
    description:
      "A balanced wireless music system for bedrooms, studies, and compact living spaces where vocal presence matters.",
    image: "/assets/sonodyne3.png",
    badge: "Wireless",
    highlights: ["80W output", "Passive radiator bass support", "Clean stereo presentation", "Everyday Bluetooth playback"],
    specs: [
      { label: "Output power", value: "80W" },
      { label: "Frequency response", value: "60Hz - 20kHz (-6dB)" },
      { label: "Net weight", value: "3.6kg" },
      { label: "Dimensions", value: "355 x 127 x 144mm" },
    ],
    inTheBox: ["Wireless speaker", "Power accessories", "Documentation"],
  },
  {
    slug: "bandish-g2",
    name: "Bandish G2",
    category: "Wireless",
    subtitle: "120W wireless high-fidelity music system",
    description:
      "A higher-output wireless speaker shaped for larger rooms, fuller bass, and a composed stereo image.",
    image: "/assets/sonodyne5.jpg",
    badge: "Wireless",
    highlights: ["120W output", "Dual woofer architecture", "Room-filling dynamics", "Classic Sonodyne voicing"],
    specs: [
      { label: "Output power", value: "120W" },
      { label: "Frequency response", value: "45Hz - 20kHz (-6dB)" },
      { label: "Net weight", value: "5.2kg" },
      { label: "Dimensions", value: "393 x 144 x 166mm" },
    ],
    inTheBox: ["Wireless speaker", "Power accessories", "Documentation"],
  },
  {
    slug: "malhar-g2",
    name: "Malhar G2",
    category: "Wireless",
    subtitle: "180W flagship wireless music system",
    description:
      "A powerful wireless music system for listeners who want scale, warmth, and serious stereo output from a single cabinet.",
    image: "/assets/sonodyne4.png",
    badge: "Wireless",
    highlights: ["180W output", "Large room authority", "Glass-fiber woofer system", "Rich, physical bass response"],
    specs: [
      { label: "Output power", value: "180W" },
      { label: "Frequency response", value: "40Hz - 20kHz (-6dB)" },
      { label: "Net weight", value: "8kg" },
      { label: "Dimensions", value: "424 x 181 x 190mm" },
    ],
    inTheBox: ["Wireless speaker", "Power accessories", "Documentation"],
  },
  {
    slug: "tandav",
    name: "Tandav",
    category: "Home Theatre",
    subtitle: "High-energy residential audio system",
    description:
      "A Sonodyne residential system concept for users who want bold dynamics, strong low-frequency presence, and cinematic impact.",
    image: "/assets/sonodyne2.jpg",
    badge: "Residential",
    highlights: ["Designed for cinematic rooms", "High-output character", "Premium Sonodyne tuning", "Made for music and movies"],
    specs: [
      { label: "Application", value: "Residential listening and home theatre" },
      { label: "Sound character", value: "Dynamic, full-bodied, immersive" },
      { label: "Connectivity", value: "System dependent" },
      { label: "Finish", value: "Premium residential audio styling" },
    ],
    inTheBox: ["Product system", "Accessories", "Documentation"],
  },
  {
    slug: "sama-6000",
    name: "SAMA 6000",
    category: "Soundbar",
    subtitle: "Premium home cinema soundbar",
    description:
      "A step-up soundbar concept in the SAMA family for immersive TV, music, and film playback with simple installation.",
    image: "/assets/sonodyne6.png",
    badge: "Soundbar",
    highlights: ["Home cinema ready", "Wireless subwoofer class experience", "Dialogue-focused tuning", "Slim soundbar footprint"],
    specs: [
      { label: "Application", value: "Home cinema" },
      { label: "Core experience", value: "Power, clarity, immersion" },
      { label: "Connectivity", value: "HDMI class soundbar workflow" },
      { label: "Installation", value: "Tabletop or wall-mounted layout" },
    ],
    inTheBox: ["Soundbar", "Subwoofer", "Remote", "Cables", "Documentation"],
  },
  {
    slug: "sama-8000",
    name: "SAMA 8000",
    category: "Soundbar",
    subtitle: "Flagship SAMA family soundbar",
    description:
      "A flagship-positioned SAMA product for users building a more ambitious cinematic listening space around Sonodyne engineering.",
    image: "/assets/sonodyne6.png",
    badge: "Soundbar",
    highlights: ["Flagship soundbar positioning", "Immersive room coverage", "Strong subwoofer-led impact", "Premium residential fit"],
    specs: [
      { label: "Application", value: "Premium home theatre" },
      { label: "Core experience", value: "Scale, dialogue clarity, impact" },
      { label: "Connectivity", value: "Modern TV audio workflow" },
      { label: "Installation", value: "Residential theatre spaces" },
    ],
    inTheBox: ["Soundbar", "Subwoofer", "Remote", "Cables", "Documentation"],
  },
];

export const productCategories = Array.from(
  new Set(productCatalog.map((product) => product.category))
);

export function getProductBySlug(slug: string) {
  return productCatalog.find((product) => product.slug === slug);
}
