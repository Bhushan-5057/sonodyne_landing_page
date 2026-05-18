"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/types";

type ProductCardProps = {
  product: Product;
  large?: boolean;
};

export function ProductCard({ product, large = false }: ProductCardProps) {
  return (
    <motion.article
      className={`${large ? "md:col-span-2 md:row-span-2" : ""} group relative min-h-[320px] overflow-hidden`}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Image
        src={product.image}
        alt={product.title}
        fill
        sizes={large ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
        className="object-cover transition duration-700 group-hover:scale-110 group-hover:blur-[1.5px]"
      />
    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:from-black/90" />
      <div className="absolute inset-0 rounded-2xl transition " />
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-white opacity-0 transition duration-300 group-hover:opacity-100">
          {product.category}
        </p>
        <h3 className="mt-2 uppercase max-w-sm font-display text-lg font-bold leading-none md:text-sm text-white tracking-[0.24em]">{product.title}</h3>
      </div>
    </motion.article>
  );
}
