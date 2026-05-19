"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ProductStackCard, type ProductStackItem } from "@/components/products/ProductStackCard";
import { CardStack } from "@/components/ui/CardStack";
import { products } from "@/constants/site";
import { fadeUp, smoothViewport, staggerContainer } from "@/lib/motion";

const productDescriptions: Record<string, string> = {
  "Reference Monitors":
    "Honest imaging, controlled low end, and studio confidence for creators who need every detail intact.",
  "Home Theatre":
    "Cinematic scale with composed dynamics for rooms built around films, concerts, and immersive nights in.",
  "Wireless Systems":
    "Clean wireless listening with refined presence, tactile warmth, and effortless everyday control.",
  "Install Audio":
    "Architectural sound designed to disappear visually while filling premium spaces with authority.",
  "Hi-Fi Speakers":
    "Elegant stereo performance with rich texture, precise vocals, and a timeless Sonodyne finish.",
};

export function ProductsShowcase() {
  const stackItems = useMemo<ProductStackItem[]>(
    () =>
      products.map((product) => ({
        id: product.title,
        title: product.title,
        description:
          productDescriptions[product.title] ??
          "Premium Sonodyne engineering shaped for serious listening spaces.",
        imageSrc: product.image,
        href: "/products",
        tag: product.category,
      })),
    []
  );

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-white py-8 transition-colors dark:bg-[#101719] md:py-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(0,153,215,.18),transparent_30%),radial-gradient(circle_at_82%_24%,rgba(63,145,208,.14),transparent_28%),linear-gradient(180deg,rgba(245,250,253,.74),rgba(255,255,255,0)_42%)] dark:bg-[radial-gradient(circle_at_18%_18%,rgba(0,153,215,.24),transparent_30%),radial-gradient(circle_at_82%_24%,rgba(63,145,208,.18),transparent_28%),linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,0)_45%)]" />
      <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal/10 blur-3xl dark:bg-royal/14" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-frost/80 to-transparent dark:from-[#101719]" />

      <div className="container-premium relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={smoothViewport}
          variants={staggerContainer}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.p variants={fadeUp} className="section-kicker">
            Product Universe
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Designed for every serious listening space.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-2 max-w-2xl text-base leading-7 text-ink/68 dark:text-white/68 md:text-lg md:leading-8"
          >
            Explore a dimensional Sonodyne lineup shaped for studios, homes,
            theatres, and refined architectural spaces.
          </motion.p>
        </motion.div>

        <motion.div
          className="relative mt-6 md:mt-10"
          initial={{ opacity: 0, y: 38 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pointer-events-none absolute left-1/2 top-[48%] h-48 w-[72%] -translate-x-1/2 rounded-full bg-electric/15 blur-3xl dark:bg-electric/18" />
          <div className="pointer-events-none absolute left-1/2 top-[54%] h-px w-[72%] -translate-x-1/2 bg-gradient-to-r from-transparent via-royal/45 to-transparent" />

          <CardStack
            items={stackItems}
            ariaLabel="Sonodyne product showcase"
            autoplay
            renderCard={(product, state) => (
              <ProductStackCard
                product={product}
                active={state.active}
                priority={state.active}
              />
            )}
          />
        </motion.div>
      </div>
    </section>
  );
}
