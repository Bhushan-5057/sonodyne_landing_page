"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiMenu, FiSearch, FiShoppingBag, FiUser } from "react-icons/fi";
import { HamburgerDrawer } from "@/components/HamburgerDrawer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const iconButton = "grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white/85 text-xl text-ink shadow-sm shadow-ink/5 transition hover:-translate-y-0.5 hover:border-royal/70 hover:bg-royal hover:text-white hover:shadow-glow dark:border-white/12 dark:bg-white/10 dark:text-white dark:shadow-black/20";

  return (
    <>
      <motion.header
        className={cn(
          "fixed left-0 right-0 top-0 z-30 transition-all duration-300",
          scrolled
            ? "border-b border-royal/10 bg-white/88 shadow-lg shadow-ink/5 backdrop-blur-2xl dark:border-white/10 dark:bg-ink/86 dark:shadow-black/20"
            : "bg-white/70 backdrop-blur-sm dark:bg-ink/58"
        )}
        initial={{ y: -86, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto flex h-20 w-full max-w-[1500px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#home" aria-label="Sonodyne home" className="group flex shrink-0 items-center">
            <Image
              src="/assets/sonodyne_logo.png"
              alt="Sonodyne"
              width={170}
              height={45}
              className="h-auto w-40 transition group-hover:drop-shadow-[0_8px_18px_rgba(0,153,215,.18)]"
              priority
            />
          </a>
          <div className="flex items-center justify-end gap-2.5 sm:gap-3">
            <button type="button" aria-label="Search" className={cn(iconButton, "hidden sm:grid")}>
              <FiSearch />
            </button>
            <ThemeToggle />
            <button type="button" aria-label="Account" className={cn(iconButton, "hidden sm:grid")}>
              <FiUser />
            </button>
            <button type="button" aria-label="Cart" className={iconButton}>
              <FiShoppingBag />
            </button>
            <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className={iconButton}>
              <FiMenu />
            </button>
          </div>
        </div>
      </motion.header>
      <HamburgerDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
