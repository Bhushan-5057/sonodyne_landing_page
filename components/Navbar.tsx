"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiMenu } from "react-icons/fi";
import { HamburgerDrawer } from "@/components/HamburgerDrawer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { productCatalog } from "@/lib/products";
import { cn } from "@/lib/utils";

const residentialProducts = productCatalog.map((product) => ({
  name: product.name,
  href: `/products/${product.slug}`,
}));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () =>
      document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <motion.header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-white/75 shadow-2xl shadow-black/5 backdrop-blur-2xl dark:bg-[#0f1517]/80"
          : "bg-transparent"
      )}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1450px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          aria-label="Sonodyne Home"
          className="group relative z-20 flex shrink-0 items-center"
        >
          <Image
            src="/assets/sonodyne_logo.png"
            alt="Sonodyne"
            width={170}
            height={45}
            priority
            className="h-auto w-[150px] transition duration-300 group-hover:scale-[1.02] group-hover:drop-shadow-[0_10px_24px_rgba(0,153,215,.25)] sm:w-[170px]"
          />
        </Link>

        <div className="hidden items-center gap-3 lg:flex">
          <nav className="flex items-center gap-2 ">
            <a
              href="https://www.sonodyne.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 font-body text-[15px] font-medium text-ink transition-all duration-300 hover:text-royal dark:text-white"
            >
              Commercial
            </a>

            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className={cn(
                  "flex items-center gap-2 px-5 py-3 font-body text-[15px] font-medium transition-all duration-300",
                  dropdownOpen
                    ? "hover:text-royal"
                    : "text-ink hover:text-royal dark:text-white"
                )}
              >
                Residential

                <FiChevronDown
                  className={cn(
                    "transition-transform duration-300",
                    dropdownOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 14,
                      scale: 0.96,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: 10,
                      scale: 0.96,
                    }}
                    transition={{
                      duration: 0.22,
                    }}
                    className="absolute right-0 top-[120%] w-[290px] overflow-hidden rounded-tl-[28px] rounded-br-[28px] border border-royal/70 bg-white/90 p-3 shadow-2xl shadow-black/10 backdrop-blur-2xl dark:border-royal dark:bg-[#11181b]/95"
                  >
                    <div className="max-h-[420px] pr-1">
                      {residentialProducts.map((item, index) => (
                        <div key={item.name} className="relative">
                          <a
                            href={item.href}
                            className="group flex items-center justify-between rounded-2xl px-4 py-3 font-body text-[15px] font-medium text-ink transition-all duration-300 hover:bg-royal hover:text-white dark:text-white"
                          >
                            <span>{item.name}</span>

                            <span className="translate-x-[-6px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                              →
                            </span>
                          </a>

                          {index !== residentialProducts.length - 1 && (
                            <div className="mx-auto h-px w-[72%] bg-gradient-to-r from-transparent via-royal/35 to-transparent dark:via-white/15" />
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="ml-2">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white/85 text-xl text-ink shadow-sm shadow-ink/5 transition hover:-translate-y-0.5 hover:border-royal/70 hover:bg-royal hover:text-white dark:border-white/12 dark:bg-white/10 dark:text-white dark:shadow-black/20"
          >
            <FiMenu />
          </button>
        </div>
      </div>

      <HamburgerDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        residentialProducts={residentialProducts}
      />
    </motion.header>
  );
}
