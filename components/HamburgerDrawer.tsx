"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FiChevronDown, FiFacebook, FiInstagram, FiMail, FiX } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

type HamburgerDrawerProps = {
  open: boolean;
  onClose: () => void;
  residentialProducts: {
    name: string;
    href: string;
  }[];
};

export function HamburgerDrawer({ open, onClose, residentialProducts }: HamburgerDrawerProps) {
  const [productsOpen, setProductsOpen] = useState(true);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close navigation overlay"
            className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            aria-label="Main menu"
            className="fixed right-0 top-0 z-50 h-dvh max-h-dvh w-full max-w-[380px] overflow-hidden border-l border-black/10 bg-white text-black shadow-2xl dark:border-white/10 dark:bg-[#111719] dark:text-white"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 230 }}
          >
            <div className="flex h-full flex-col overflow-y-auto overscroll-contain px-6 pb-8 pt-6 sm:px-9">
              <div className="flex items-start justify-between gap-5">
                <Image
                  src="/assets/sonodyne_logo.png"
                  alt="Sonodyne"
                  width={236}
                  height={62}
                  className="h-auto w-44 max-w-[74%] dark:hidden"
                  priority
                />
                <Image
                  src="/assets/sonodyne_logo.png"
                  alt="Sonodyne"
                  width={236}
                  height={62}
                  className="hidden h-auto w-44 max-w-[74%] brightness-0 invert dark:block"
                  priority
                />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={onClose}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/10 text-2xl text-black transition hover:rotate-90 hover:border-royal hover:text-royal dark:border-white/12 dark:text-white"
                >
                  <FiX />
                </button>
              </div>

              <motion.nav
                className="mt-9 flex flex-col gap-3"
                variants={{
                  show: { transition: { staggerChildren: 0.045 } },
                  hidden: {}
                }}
                initial="hidden"
                animate="show"
              >
                <motion.a
                  href="https://www.sonodyne.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="rounded-2xl border border-black/8 bg-black/[0.03] px-4 py-3 text-sm font-bold text-ink transition hover:border-royal hover:bg-royal hover:text-white dark:border-white/10 dark:bg-white/[0.06] dark:text-white"
                  variants={{
                    hidden: { opacity: 0, x: 22 },
                    show: { opacity: 1, x: 0 }
                  }}
                >
                  Commercial
                </motion.a>

                <motion.div
                  className="overflow-hidden rounded-2xl border border-black/8 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.06]"
                  variants={{
                    hidden: { opacity: 0, x: 22 },
                    show: { opacity: 1, x: 0 }
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setProductsOpen((current) => !current)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-ink transition hover:text-royal dark:text-white"
                    aria-expanded={productsOpen}
                  >
                    Residential
                    <FiChevronDown
                      className={`text-lg transition-transform duration-300 ${productsOpen ? "rotate-180 text-royal" : ""}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {productsOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-black/10 p-2 dark:border-white/10">
                          {residentialProducts.map((item) => (
                            <a
                              key={item.name}
                              href={item.href}
                              onClick={onClose}
                              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink/78 transition hover:bg-royal hover:text-white dark:text-white/78"
                            >
                              {item.name}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              </motion.nav>

              <div className="mt-auto pt-8">
                <div className="flex flex-wrap items-center gap-4">
                  {[
                    { Icon: FiFacebook, label: "Facebook" },
                    { Icon: FaXTwitter, label: "X" },
                    { Icon: FiInstagram, label: "Instagram" },
                    { Icon: FiMail, label: "Email" }
                  ].map(({ Icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="text-xl text-black transition hover:-translate-y-1 hover:text-royal dark:text-white"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
                <Image
                  src="https://www.sonodyne.com/assest_frontend/template2/images/made-in-india-white.png"
                  alt="Made in India since 1970"
                  width={190}
                  height={58}
                  className="mt-6 h-auto w-40 brightness-0 dark:brightness-100"
                />
              </div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
