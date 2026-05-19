"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowDown, FiArrowRight } from "react-icons/fi";

export function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);

  const titles = useMemo(
    () => [
      "Studio-Grade",
      "Cinematic",
      "Immersive",
      "Powerful",
      "Premium",
    ],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      setTitleNumber((prev) => (prev === titles.length - 1 ? 0 : prev + 1));
    }, 2200);

    return () => clearTimeout(timeout);
  }, [titleNumber, titles]);

  return (
    <section
      id="home"
      className="relative min-h-dvh overflow-hidden"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/assets/sonodyne-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Sonodyne audio product showcase video"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.94),rgba(255,255,255,.55),rgba(255,255,255,.82))] dark:bg-[linear-gradient(90deg,rgba(15,21,23,.92),rgba(15,21,23,.42),rgba(15,21,23,.84))]" />

      <div className="absolute inset-0 bg-radial-blue opacity-90" />

      <div className="absolute left-[-10%] top-[10%] h-72 w-72 rounded-full bg-electric/20 blur-3xl" />
      <div className="absolute right-[-10%] bottom-[10%] h-80 w-80 rounded-full bg-royal/20 blur-3xl" />

      <div className="container-premium relative z-10 flex min-h-dvh items-center pt-24">
        <motion.div
          className="max-w-5xl"
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center rounded-full border border-royal/20 bg-white/70 px-4 py-2 text-sm font-medium text-royal shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            Crafted in India Since 1970
          </motion.div>

          <div className="mt-8 flex flex-col gap-2">
            <h1 className="text-[clamp(2.35rem,5.4vw,4.7rem)] font-bold leading-[1.02] text-blue dark:text-white">
              Premium Audio
            </h1>

            <div className="relative h-[60px] overflow-hidden md:h-[78px]">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={titles[titleNumber]}
                  initial={{ y: 120, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -120, opacity: 0 }}
                  transition={{
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute left-0 top-0 text-[clamp(2.35rem,5.4vw,4.7rem)] font-bold leading-[1.02] text-royal"
                >
                  {titles[titleNumber]} Sound
                </motion.h1>
              </AnimatePresence>
            </div>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-8 max-w-2xl text-base leading-8 text-ink/75 dark:text-white/75 md:text-xl"
          >
            Studio-grade clarity, cinematic presence, and timeless Indian
            engineering crafted for listeners who truly hear every detail.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/products"
              className="premium-button group bg-royal text-white shadow-glow transition-all duration-300 hover:scale-[1.02] hover:bg-electric"
            >
              Explore Products
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <a
              href="#experience"
              className="premium-button border border-royal/20 bg-white/80 text-ink shadow-sm shadow-ink/5 backdrop-blur-xl transition-all duration-300 hover:border-royal/60 hover:bg-white hover:text-royal dark:border-white/12 dark:bg-white/10 dark:text-white dark:hover:text-electric"
            >
              Discover Sound
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#products"
        aria-label="Scroll to products"
        className="absolute bottom-8 left-1/2 z-10 grid h-14 w-9 -translate-x-1/2 place-items-center rounded-full border border-royal/25 bg-white/75 text-royal shadow-lg backdrop-blur-xl dark:border-white/12 dark:bg-white/10 dark:text-white"
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 1.7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <FiArrowDown />
      </motion.a>
    </section>
  );
}
