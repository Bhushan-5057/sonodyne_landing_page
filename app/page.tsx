import { Navbar } from "@/components/Navbar";
import { Footer } from "@/layouts/Footer";
import { BrandStory } from "@/sections/BrandStory";
import { Clients } from "@/sections/Clients";
import { ExperienceSound } from "@/sections/ExperienceSound";
import { Hero } from "@/sections/Hero";
import { Newsletter } from "@/sections/Newsletter";
import { ProductsShowcase } from "@/sections/ProductsShowcase";
import { Testimonials } from "@/sections/Testimonials";
import { TrendingProduct } from "@/sections/TrendingProduct";
import { WhyChoose } from "@/sections/WhyChoose";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductsShowcase />
        <TrendingProduct />
        <BrandStory />
        <WhyChoose />
        <ExperienceSound />
        <Testimonials />
        <Newsletter />
        <Clients />
      </main>
      <Footer />
    </>
  );
}
