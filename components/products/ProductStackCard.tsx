"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { cn } from "@/lib/utils";

export type ProductStackItem = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  href: string;
  tag: string;
};

type ProductStackCardProps = {
  product: ProductStackItem;
  active: boolean;
  priority?: boolean;
};

export function ProductStackCard({
  product,
  active,
  priority = false,
}: ProductStackCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      aria-label={product.title}
      className={cn(
        "group relative overflow-hidden",
       "aspect-[1/1.08] xs:aspect-[1/1] sm:aspect-[1.2/1] md:aspect-[1.5/1] lg:aspect-[1.9/1]",
        active
          ? "border-cyan-400/50"
          : "border-white/10"
      )}
      animate={
        active && !reducedMotion
          ? {
              y: [0, -4, 0],
            }
          : {
              y: 0,
            }
      }
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Image
        src={product.imageSrc}
        alt={product.title}
        fill
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        sizes="(max-width:768px) 94vw, (max-width:1200px) 520px, 620px"
        className={cn(
          "object-cover transition"
        )}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,174,255,.22),transparent_40%)]" />

      <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
       <span className="max-w-[78%] truncate rounded-full border border-white/15 bg-white/10 px-2 py-[5px] text-[9px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-xl sm:max-w-full sm:px-3 sm:text-[11px] sm:tracking-[0.18em]">
          {product.tag}
        </span>

        <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,.95)]" />
      </div>

      <div className="absolute bottom-0 left-0 top-[2.7rem] z-10 flex w-full max-w-[88%] flex-col justify-end p-3 sm:top-[3.1rem] sm:max-w-[72%] sm:p-5 md:max-w-[58%] md:p-7">
       <h3 className="line-clamp-2 break-words text-[15px] font-black uppercase leading-[1.1] tracking-[0.025em] text-white sm:text-2xl sm:tracking-[0.05em] md:text-3xl">
          {product.title}
        </h3>

       <p className="mt-1 line-clamp-2 text-[11px] leading-[1.35] text-white dark:text-white/72 sm:mt-2 sm:line-clamp-3 sm:text-sm sm:leading-6 md:text-[15px]">
          {product.description}
        </p>

        <Link
          href={product.href}
          className="mt-4 inline-flex h-10 w-fit items-center justify-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-400 hover:text-white sm:mt-5 sm:h-11 sm:px-5"
        >
          Explore
          <FiArrowUpRight />
        </Link>
      </div>
    </motion.article>
  );
}
