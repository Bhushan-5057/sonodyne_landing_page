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
        "group relative overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,.24)]",
        "aspect-[1.90/1]",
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

      <div className="absolute inset-x-5 top-5 flex items-center justify-between">
        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white backdrop-blur-xl">
          {product.tag}
        </span>

        <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,.95)]" />
      </div>

      <div className="absolute bottom-0 left-0 z-10 flex h-full w-full max-w-[58%] flex-col justify-end p-5 sm:p-7">
        <h3 className="text-2xl font-black uppercase leading-[1] tracking-[0.08em] text-white md:text-3xl">
          {product.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-white dark:text-white/72 md:text-[15px]">
          {product.description}
        </p>

        <Link
          href={product.href}
          className="mt-5 inline-flex h-11 w-fit items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-400 hover:text-white"
        >
          Explore
          <FiArrowUpRight />
        </Link>
      </div>
    </motion.article>
  );
}
