import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./layouts/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#131A1C",
        obsidian: "#23201D",
        royal: "#0099D7",
        indigoDeep: "#006EA5",
        electric: "#3F91D0",
        frost: "#F5FAFD",
        paper: "#FFFFFF",
        mist: "#EAF4F9"
      },
      fontFamily: {
        sans: ["var(--font-lato)", "sans-serif"],

        display: ["var(--font-playfair)", "serif"],

        modern: ["var(--font-alan)", "sans-serif"],

        body: ["var(--font-rubik)", "sans-serif"],

        accent: ["var(--font-josefin)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 18px 42px rgba(0, 153, 215, 0.22)",
        soft: "0 22px 70px rgba(19, 26, 28, 0.12)"
      },
      backgroundImage: {
        "radial-blue": "radial-gradient(circle at 24% 18%, rgba(0,153,215,.18), transparent 34%), radial-gradient(circle at 78% 8%, rgba(63,145,208,.12), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;
