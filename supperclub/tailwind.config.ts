import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark primary — warm-black background matches the logo's native habitat.
        obsidian: {
          DEFAULT: "#0E0C0A",
          soft: "#1A1815",
          100: "#2A2520",
        },
        // Cream text on dark — warmer than pure white, feels inhabited.
        cream: {
          DEFAULT: "#F6F1E6",
          50: "#FBF8F1",
          100: "#F6F1E6",
          200: "#E8DFCE",
          300: "#C9BEA8",
          muted: "#8A8174",
          subtle: "#5A5349",
        },
        // Brand yellow. One accent, used sparingly.
        honey: {
          DEFAULT: "#FFD14C",
          light: "#FFE28A",
          deep: "#E8B93A",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-geist)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.03em",
      },
      animation: {
        "fade-up": "fadeUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fadeIn 1.2s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
