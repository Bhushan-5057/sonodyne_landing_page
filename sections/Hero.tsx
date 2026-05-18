"use client";

import { motion } from "framer-motion";
import { FiArrowDown, FiArrowRight } from "react-icons/fi";

export function Hero() {
  return (
    <section id="home" className="relative min-h-dvh overflow-hidden">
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
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.92),rgba(255,255,255,.62),rgba(255,255,255,.84))] dark:bg-[linear-gradient(90deg,rgba(15,21,23,.9),rgba(15,21,23,.46),rgba(15,21,23,.86))]" />
      <div className="absolute inset-0 bg-radial-blue opacity-90" />

      <div className="container-premium relative z-10 flex min-h-dvh items-center pt-20">
        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0, y: 54, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-kicker">
            Crafted in India Since 1970
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,5.6vw,4.15rem)] text-blue font-bold leading-[0.96] tracking-normal">
            Premium Audio Experience
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/70 dark:text-white md:text-xl">
            Studio-grade clarity, cinematic presence, and timeless Indian engineering for people who hear the details.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#products" className="premium-button bg-royal text-white shadow-glow hover:bg-electric">
              Explore Products <FiArrowRight />
            </a>
            <a href="#experience" className="premium-button border border-royal/20 bg-white/80 text-ink shadow-sm shadow-ink/5 backdrop-blur-xl hover:border-royal/60 hover:text-royal dark:border-white/12 dark:bg-white/10 dark:text-white dark:hover:text-electric">
              Discover Sound
            </a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#products"
        aria-label="Scroll to products"
        className="absolute bottom-8 left-1/2 z-10 grid h-14 w-9 -translate-x-1/2 place-items-center rounded-full border border-royal/25 bg-white/75 text-royal shadow-sm backdrop-blur-xl dark:border-white/12 dark:bg-white/10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
      >
        <FiArrowDown />
      </motion.a>
    </section>
  );
}
