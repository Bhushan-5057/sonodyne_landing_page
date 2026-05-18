"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiFacebook, FiInstagram, FiMail, FiPlus, FiSearch, FiX } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { navItems } from "@/constants/site";

type HamburgerDrawerProps = {
  open: boolean;
  onClose: () => void;
};

const expandableItems = new Set(["Products", "Sonoguide", "Sonodyne Store", "References"]);
const drawerItems = navItems.map((item) => (item === "Preference" ? "References" : item));

export function HamburgerDrawer({ open, onClose }: HamburgerDrawerProps) {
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
            className="fixed right-0 top-0 z-50 h-dvh max-h-dvh w-full max-w-[410px] overflow-hidden bg-white text-black shadow-2xl dark:bg-[#111719] dark:text-white"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 230 }}
          >
            <div className="flex h-full flex-col overflow-y-auto overscroll-contain px-8 pb-9 pt-7 sm:px-12">
              <div className="flex items-start justify-between gap-5">
                <Image
                  src="/assets/sonodyne_logo.png"
                  alt="Sonodyne"
                  width={236}
                  height={62}
                  className="h-auto w-56 max-w-[78%] dark:hidden"
                  priority
                />
                <Image
                  src="/assets/sonodyne_logo.png"
                  alt="Sonodyne"
                  width={236}
                  height={62}
                  className="hidden h-auto w-56 max-w-[78%] brightness-0 invert dark:block"
                  priority
                />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={onClose}
                  className="grid h-10 w-10 shrink-0 place-items-center text-3xl text-black transition hover:rotate-90 hover:text-royal dark:text-white"
                >
                  <FiX />
                </button>
              </div>

              <form className="mt-8 flex min-h-12 items-center gap-3 rounded-full border border-royal/18 bg-frost px-5 text-ink/70 shadow-sm shadow-ink/5 sm:hidden dark:border-white/12 dark:bg-white/[0.08] dark:text-white/70">
                <FiSearch className="text-lg text-royal" />
                <label className="sr-only" htmlFor="drawer-search">Search</label>
                <input
                  id="drawer-search"
                  type="search"
                  placeholder="Search products"
                  className="w-full bg-transparent text-sm font-semibold text-ink placeholder:text-ink/45 focus:outline-none dark:text-white dark:placeholder:text-white/45"
                />
              </form>

              <motion.nav
                className="mt-10 flex flex-col items-start gap-2.5"
                variants={{
                  show: { transition: { staggerChildren: 0.045 } },
                  hidden: {}
                }}
                initial="hidden"
                animate="show"
              >
                {drawerItems.map((item) => {
                  const expandable = expandableItems.has(item);

                  return (
                    <motion.a
                      key={item}
                      href="#"
                      className="group flex items-center gap-4 text-[0.98rem] font-bold uppercase leading-tight tracking-normal transition hover:text-royal"
                      variants={{
                        hidden: { opacity: 0, x: 22 },
                        show: { opacity: 1, x: 0 }
                      }}
                    >
                      {expandable ? (
                        <FiPlus className="text-[1.15rem] text-royal transition group-hover:rotate-90" />
                      ) : (
                        <span className="w-[1.15rem]" aria-hidden="true" />
                      )}
                      <span>{item}</span>
                    </motion.a>
                  );
                })}
              </motion.nav>

              <div className="mt-9 pl-[2.2rem]">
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
                      className="text-[1.35rem] text-black transition hover:-translate-y-1 hover:text-royal dark:text-white"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
                <Image
                  src="https://www.sonodyne.com/assest_frontend/template2/images/made-in-india-black.png"
                  alt="Made in India since 1970"
                  width={190}
                  height={58}
                  className="mt-5 h-auto w-40 dark:hidden"
                />
                <Image
                  src="https://www.sonodyne.com/assest_frontend/template2/images/made-in-india-white.png"
                  alt="Made in India since 1970"
                  width={190}
                  height={58}
                  className="mt-5 hidden h-auto w-40 dark:block"
                />
              </div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
