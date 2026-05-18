"use client";

import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
};

function getInitialDarkTheme() {
  if (typeof window === "undefined") {
    return false;
  }

  const storedTheme = window.localStorage.getItem("sonodyne-theme");
  return storedTheme ? storedTheme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const [dark, setDark] = useState(getInitialDarkTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("sonodyne-theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleTheme = () => {
    setDark((current) => !current);
  };

  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      onClick={toggleTheme}
      suppressHydrationWarning
      className={cn(
        "group grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white/85 text-xl text-ink shadow-sm shadow-ink/5 transition hover:-translate-y-0.5 hover:border-royal/70 hover:bg-royal hover:text-white hover:shadow-glow dark:border-white/12 dark:bg-white/10 dark:text-white dark:shadow-black/20",
        className
      )}
    >
      <span className="relative grid h-5 w-5 place-items-center overflow-hidden">
        <FiSun className={cn("absolute transition duration-300", dark ? "-translate-y-6 opacity-0" : "translate-y-0 opacity-100")} />
        <FiMoon className={cn("absolute transition duration-300", dark ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")} />
      </span>
    </button>
  );
}
