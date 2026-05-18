"use client";

import { motion } from "framer-motion";
import { FiArrowRight, FiMail } from "react-icons/fi";

export function Newsletter() {
  return (
    <section id="newsletter" className="bg-frost py-24 transition-colors dark:bg-[#151f22]">
      <div className="container-premium">
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-royal/16 bg-[linear-gradient(135deg,rgba(255,255,255,.96),rgba(234,244,249,.88),rgba(0,153,215,.14))] px-6 py-16 text-center shadow-glow dark:border-white/10 dark:bg-[linear-gradient(135deg,rgba(255,255,255,.09),rgba(0,153,215,.12),rgba(255,255,255,.05))] md:px-14 md:py-24"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 bg-radial-blue opacity-70" />
          <div className="relative mx-auto max-w-3xl">
            <p className="section-kicker">Newsletter</p>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,4.25rem)] font-bold leading-[1.02]">
              Hear new launches first.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-ink/68 dark:text-white/68">
              Product stories, audio notes, and curated updates from the Sonodyne world.
            </p>
            <form className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-stretch">
              <label className="sr-only" htmlFor="newsletter-email">Email address</label>
              <div className="flex min-h-12 flex-1 items-center gap-3 rounded-full border border-royal/16 bg-white/85 px-5 text-ink/65 shadow-sm shadow-ink/5 backdrop-blur-xl dark:border-white/12 dark:bg-white/10 dark:text-white/65">
                <FiMail />
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-transparent text-ink placeholder:text-ink/45 dark:text-white dark:placeholder:text-white/45"
                />
              </div>
              <button type="submit" className="premium-button min-h-12 shrink-0 bg-royal px-6 text-white hover:bg-electric">
                Subscribe <FiArrowRight />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
