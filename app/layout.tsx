import type { Metadata } from "next";
import { SmoothScroll } from "@/components/SmoothScroll";
import "swiper/css";
import "@/styles/globals.css";

import {
  Alan_Sans,
  Josefin_Sans,
  Lato,
  Playfair_Display,
  Rubik,
} from "next/font/google";

const alanSans = Alan_Sans({
  subsets: ["latin"],
  variable: "--font-alan",
});

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
});

export const metadata: Metadata = {
  title: "Sonodyne | Premium Audio Experience",
  description:
    "A premium modern landing page for Sonodyne, showcasing studio-grade audio, Indian engineering, and immersive sound experiences.",
  keywords: [
    "Sonodyne",
    "premium audio",
    "speakers",
    "home theatre",
    "studio monitors",
    "Made in India audio",
  ],
  openGraph: {
    title: "Sonodyne | Premium Audio Experience",
    description:
      "Crafted in India since 1970. Studio-grade sound for homes, creators, and venues.",
    images: ["/assets/sonodyne.png"],
    type: "website",
  },
  metadataBase: new URL("https://sonodyne-premium.local"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${alanSans.variable}
        ${josefinSans.variable}
        ${lato.variable}
        ${playfair.variable}
        ${rubik.variable}
      `}
    >
      <body suppressHydrationWarning>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
