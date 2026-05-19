"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";

const SQRT_5000 = Math.sqrt(5000);

const testimonials = [
  {
    tempId: 0,
    quote:
      "The clarity, depth, and balance completely transformed my listening experience.",
    name: "Rahul Mehta",
    role: "Audiophile & Music Producer",
    image:
      "https://i.pravatar.cc/150?img=11",
  },
  {
    tempId: 1,
    quote:
      "Sonodyne speakers deliver studio-quality sound with a beautifully premium aesthetic.",
    name: "Ananya Sharma",
    role: "Interior Designer",
    image:
      "https://i.pravatar.cc/150?img=32",
  },
  {
    tempId: 2,
    quote:
      "Every note feels immersive. It genuinely feels like a live concert at home.",
    name: "Vikram Joshi",
    role: "Home Theatre Enthusiast",
    image:
      "https://i.pravatar.cc/150?img=15",
  },
  {
    tempId: 3,
    quote:
      "Minimal design, exceptional engineering, and incredibly refined sound.",
    name: "Priya Nair",
    role: "Architect",
    image:
      "https://i.pravatar.cc/150?img=48",
  },
  {
    tempId: 4,
    quote:
      "The soundstage and vocal precision are simply unmatched in this category.",
    name: "Arjun Patel",
    role: "Sound Engineer",
    image:
      "https://i.pravatar.cc/150?img=22",
  },
];

export function Testimonials() {
  const [cardSize, setCardSize] = useState(310);
  const [stageHeight, setStageHeight] = useState(520);

  const [items, setItems] = useState(testimonials);

  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setCardSize(248);
        setStageHeight(440);
      } else if (width < 1024) {
        setCardSize(285);
        setStageHeight(480);
      } else {
        setCardSize(310);
        setStageHeight(520);
      }
    };

    updateSize();

    window.addEventListener("resize", updateSize);

    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleMove = (steps: number) => {
    const updated = [...items];

    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = updated.shift();

        if (!item) return;

        updated.push({
          ...item,
          tempId: Math.random(),
        });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = updated.pop();

        if (!item) return;

        updated.unshift({
          ...item,
          tempId: Math.random(),
        });
      }
    }

    setItems(updated);
  };

  return (
    <section className="relative overflow-hidden bg-white py-24 transition-colors dark:bg-[#0d1416] md:py-32">
      <div className="absolute inset-0 bg-radial-blue opacity-40" />

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="section-kicker">
            Testimonials
          </p>

          <h2 className="section-title max-w-4xl">
            Crafted for listeners who hear every detail.
          </h2>

          <p className="mt-5 max-w-2xl font-body text-base leading-7 text-ink/70 dark:text-white/70 md:text-lg md:leading-8">
            Trusted by audiophiles, creators, and music lovers who expect
            exceptional clarity, balance, and immersive sound.
          </p>
        </motion.div>

        <div
          className="relative mt-14 overflow-hidden md:mt-16 lg:mt-20"
          style={{
            height: stageHeight,
          }}
        >
          {items.map((item, index) => {
            const position =
              items.length % 2
                ? index - (items.length + 1) / 2
                : index - items.length / 2;

            const isCenter = position === 0;

            return (
              <motion.div
                key={item.tempId}
                onClick={() => handleMove(position)}
                className={`
                  absolute left-1/2 top-1/2 cursor-pointer overflow-hidden
                  border transition-all duration-500 ease-out
                  backdrop-blur-2xl
                  ${isCenter
                    ? "z-20 border-royal bg-royal text-white shadow-[0_35px_90px_rgba(0,153,215,.35)]"
                    : "z-10 border-black/5 bg-white/70 text-ink shadow-2xl shadow-black/5 hover:border-royal/40 dark:border-white/10 dark:bg-white/5 dark:text-white"}
                `}
                style={{
                  width: cardSize,
                  height: cardSize,
                  clipPath: `polygon(42px 0%, calc(100% - 42px) 0%, 100% 42px, 100% 100%, calc(100% - 42px) 100%, 42px 100%, 0 100%, 0 0)`,

                  transform: `
                    translate(-50%, -50%)
                    translateX(${(cardSize / 1.5) * position}px)
                    translateY(${isCenter ? -38 : position % 2 ? 14 : -14}px)
                    rotate(${isCenter ? 0 : position % 2 ? 3 : -3}deg)
                  `,
                }}
              >
                <span
                  className="absolute right-[-2px] top-[40px] block origin-top-right rotate-45 bg-white/20 dark:bg-white/10"
                  style={{
                    width: SQRT_5000,
                    height: 1,
                  }}
                />

                <div className="flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-1 text-sm text-yellow-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar key={i} className="fill-current" />
                    ))}
                  </div>

                  <img
                    src={item.image}
                    alt={item.name}
                    className="mt-5 h-12 w-12 rounded-full object-cover ring-4 ring-white/20 sm:h-14 sm:w-14"
                  />

                  <p
                    className={`
                      mt-5 font-body text-sm leading-6 sm:text-[0.95rem] sm:leading-7
                      ${isCenter
                        ? "text-white"
                        : "text-ink/75 dark:text-white/75"}
                    `}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  <div className="mt-auto pt-5">
                    <h3 className="text-lg font-bold sm:text-xl">
                      {item.name}
                    </h3>

                    <p
                      className={`
                        mt-2 font-accent text-[0.68rem] uppercase tracking-[0.14em] sm:text-xs
                        ${isCenter
                          ? "text-white/75"
                          : "text-ink/45 dark:text-white/45"}
                      `}
                    >
                      {item.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          <div className="absolute bottom-0 left-1/2 z-30 flex -translate-x-1/2 gap-4">
            <button
              onClick={() => handleMove(-1)}
              className="
                grid h-14 w-14 place-items-center rounded-full
                border border-black/10 bg-white/80 text-xl text-ink
                shadow-xl shadow-black/5 backdrop-blur-xl
                transition-all duration-300
                hover:-translate-y-1 hover:border-royal hover:bg-royal hover:text-white
                dark:border-white/10 dark:bg-white/10 dark:text-white
              "
              aria-label="Previous testimonial"
            >
              <FiChevronLeft />
            </button>

            <button
              onClick={() => handleMove(1)}
              className="
                grid h-14 w-14 place-items-center rounded-full
                border border-black/10 bg-white/80 text-xl text-ink
                shadow-xl shadow-black/5 backdrop-blur-xl
                transition-all duration-300
                hover:-translate-y-1 hover:border-royal hover:bg-royal hover:text-white
                dark:border-white/10 dark:bg-white/10 dark:text-white
              "
              aria-label="Next testimonial"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
