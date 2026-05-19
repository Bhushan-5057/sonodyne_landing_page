"use client";

import { motion } from "framer-motion";
import { fadeUp, smoothViewport, staggerContainer } from "@/lib/motion";

const milestones = ["1970", "Studio", "Cinema", "Today"];

export function BrandStory() {
  return (
    <section id="story" className="bg-white py-24 transition-colors dark:bg-[#101719] md:py-32">
      <div className="container-premium">
        <motion.div className="grid gap-12 lg:grid-cols-[.95fr_1.05fr]" initial="hidden" whileInView="visible" viewport={smoothViewport} variants={staggerContainer}>
          <motion.div variants={fadeUp}>
            <p className="section-kicker">Brand Story</p>
            <h2 className="section-title">50 Years of Audio Excellence</h2>
          </motion.div>
          <motion.p variants={fadeUp} className="max-w-2xl text-base leading-7 text-ink/68 dark:text-white/68 md:text-lg md:leading-8">
            Sonodyne has shaped Indian listening across homes, studios, auditoriums, and cinemas. This landing experience translates that legacy into a cleaner, faster, more tactile digital presence.
          </motion.p>
        </motion.div>

        <div className="mt-16 grid gap-4 md:grid-cols-4">
          {milestones.map((item, index) => (
            <motion.div
              key={item}
              className="glass-panel rounded-2xl p-6"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={smoothViewport}
              transition={{ delay: index * 0.08 }}
            >
              <span className="text-3xl font-bold text-ink dark:text-white md:text-[2rem]">{item}</span>
              <p className="mt-5 text-sm leading-6 text-ink/62 dark:text-white/62">
                A chapter in acoustic craft, from foundational engineering to modern immersive sound systems.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
