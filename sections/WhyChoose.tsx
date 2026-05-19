"use client";

import { motion } from "framer-motion";
import { features } from "@/constants/site";
import { fadeUp, smoothViewport, staggerContainer } from "@/lib/motion";

export function WhyChoose() {
  return (
    <section className="bg-frost py-24 transition-colors dark:bg-[#151f22] md:py-32">
      <div className="container-premium">
        <motion.div initial="hidden" whileInView="visible" viewport={smoothViewport} variants={staggerContainer}>
          <motion.p variants={fadeUp} className="section-kicker">Why Choose Sonodyne</motion.p>
          <motion.h2 variants={fadeUp} className="section-title max-w-4xl">Technology with a listener-first soul.</motion.h2>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              className="glass-panel group rounded-2xl p-7 transition hover:-translate-y-2 hover:border-royal/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={smoothViewport}
              transition={{ delay: index * 0.06 }}
            >
              <feature.icon className="text-4xl text-royal transition group-hover:scale-110" />
              <h3 className="mt-7 text-xl font-bold md:text-[1.35rem]">{feature.title}</h3>
              <p className="mt-4 text-sm leading-7 text-ink/63 dark:text-white/63">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
