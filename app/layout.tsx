import type { Metadata } from "next";
import { SmoothScroll } from "@/components/SmoothScroll";
import "swiper/css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Sonodyne | Premium Audio Experience",
  description:
    "A premium modern landing page for Sonodyne, showcasing studio-grade audio, Indian engineering, and immersive sound experiences.",
  keywords: ["Sonodyne", "premium audio", "speakers", "home theatre", "studio monitors", "Made in India audio"],
  openGraph: {
    title: "Sonodyne | Premium Audio Experience",
    description: "Crafted in India since 1970. Studio-grade sound for homes, creators, and venues.",
    images: ["/assets/sonodyne.png"],
    type: "website"
  },
  metadataBase: new URL("https://sonodyne-premium.local")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
