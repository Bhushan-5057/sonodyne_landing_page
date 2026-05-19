"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { trendingFeatures } from "@/constants/site";
import { fadeUp, smoothViewport, staggerContainer } from "@/lib/motion";

export function TrendingProduct() {
  return (
    <section className="relative overflow-hidden bg-frost py-24 transition-colors dark:bg-[#151f22] md:py-32">
      <div className="container-premium grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div
          className="relative min-h-[520px]"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={smoothViewport}
          transition={{ duration: 0.75 }}
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-royal/20 via-white to-electric/12 blur-2xl dark:via-white/10" />
          <div className="relative h-[500px] overflow-hidden rounded-tl-[28px] rounded-br-[28px] border border-royal/12 bg-white shadow-soft dark:border-white/10 dark:bg-white/10">
            <Image src="/assets/sonodyne6.png" alt="Featured Sonodyne product" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <motion.div
            className="absolute -right-3 bottom-0 h-44 w-44 overflow-hidden rounded-tl-[28px] rounded-br-[28px] border border-royal/18 bg-white shadow-glow dark:border-white/10 dark:bg-white/10 sm:-right-8 sm:h-64 sm:w-64"
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image src="/assets/sonodyne7.jpg" alt="Sonodyne companion product" fill sizes="260px" className="object-cover" />
          </motion.div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={smoothViewport} variants={staggerContainer}>
          <motion.p variants={fadeUp} className="section-kicker">Trending Product</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            A flagship voice for modern rooms.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-base leading-7 text-ink/68 dark:text-white/68 md:text-lg md:leading-8">
            Engineered for depth, control, and scale, this Sonodyne system brings studio confidence into everyday listening with a refined visual presence.
          </motion.p>
          <motion.ul variants={staggerContainer} className="mt-8 space-y-4">
            {trendingFeatures.map((feature) => (
              <motion.li key={feature} variants={fadeUp} className="flex gap-3 text-ink/78 dark:text-white/78">
                <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-royal text-white">
                  <FiCheck />
                </span>
                {feature}
              </motion.li>
            ))}
          </motion.ul>
          <motion.a variants={fadeUp} href="#newsletter" className="premium-button mt-9 bg-royal text-white shadow-glow hover:bg-electric">
            Explore Signature Series <FiArrowUpRight />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
