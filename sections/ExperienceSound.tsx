"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function ExperienceSound() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="experience" ref={ref} className="relative min-h-[82vh] overflow-hidden py-28">
      <motion.div className="absolute inset-0 scale-110" style={{ y }}>
        <Image src="/assets/sonodyne4.png" alt="Immersive Sonodyne speaker environment" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.92),rgba(255,255,255,.42),rgba(255,255,255,.88))] dark:bg-[linear-gradient(90deg,rgba(15,21,23,.9),rgba(15,21,23,.38),rgba(15,21,23,.84))]" />
      <div className="container-premium relative z-10 flex min-h-[62vh] items-center">
        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0, y: 44 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-kicker">Experience Sound</p>
          <h2 className="mt-5 font-display text-[clamp(2.4rem,5.4vw,5.2rem)] font-bold leading-[1]">
            Feel the room become the instrument.
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/72 dark:text-white/72">
            A cinematic full-width moment built for depth, impact, and the quiet tension before the first note lands.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
