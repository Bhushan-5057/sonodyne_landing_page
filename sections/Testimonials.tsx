"use client";

import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { testimonials } from "@/constants/site";
import { fadeUp, smoothViewport, staggerContainer } from "@/lib/motion";

export function Testimonials() {
  return (
    <section className="bg-white py-24 transition-colors dark:bg-[#101719] md:py-32">
      <div className="container-premium">
        <motion.div initial="hidden" whileInView="visible" viewport={smoothViewport} variants={staggerContainer}>
          <motion.p variants={fadeUp} className="section-kicker">Testimonials</motion.p>
          <motion.h2 variants={fadeUp} className="section-title max-w-4xl">Loved by people who listen closely.</motion.h2>
        </motion.div>

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, A11y]}
            autoplay={{ delay: 3400, disableOnInteraction: false }}
            loop
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1100: { slidesPerView: 3 }
            }}
            aria-label="Customer testimonials"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.name} className="h-auto">
                <article className="glass-panel h-full rounded-2xl p-7">
                  <div className="flex gap-1 text-royal" aria-label={`${item.rating} star rating`}>
                    {Array.from({ length: item.rating }).map((_, index) => (
                      <FiStar key={index} className="fill-current" />
                    ))}
                  </div>
                  <p className="mt-8 text-lg leading-8 text-ink/78 dark:text-white/78">&quot;{item.quote}&quot;</p>
                  <div className="mt-9 border-t border-ink/10 pt-5 dark:border-white/10">
                    <h3 className="font-display text-xl font-bold">{item.name}</h3>
                    <p className="mt-1 text-sm text-ink/52 dark:text-white/52">{item.role}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
