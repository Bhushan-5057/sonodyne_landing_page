"use client";

import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/constants/site";
import { fadeUp, smoothViewport, staggerContainer } from "@/lib/motion";

export function ProductsShowcase() {
  return (
    <section id="products" className="relative overflow-hidden bg-white py-24 transition-colors dark:bg-[#101719] md:py-32">
      <div className="container-premium">
        <motion.div initial="hidden" whileInView="visible" viewport={smoothViewport} variants={staggerContainer}>
          <motion.p variants={fadeUp} className="section-kicker">Product Universe</motion.p>
          <motion.h2 variants={fadeUp} className="section-title max-w-4xl">Designed for every serious listening space.</motion.h2>
        </motion.div>

        <div className="mt-14 grid auto-rows-[320px] grid-cols-1 gap-5 md:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.title} product={product} large={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
