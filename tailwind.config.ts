import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    // The zine has one layout change: at 900px it folds to a single column.
    screens: { md: "901px" },
    extend: {
      colors: {
        paper: "#e8e8e5",
        sheet: "#fbfbf9",
        ink: "#0e0e0e",
        pink: "#ff3b8d",
        yellow: "#f3fb3c",
        // Pink that is dark enough to read as text on paper.
        magenta: "#c4005a",
      },
      transitionTimingFunction: {
        settle: "cubic-bezier(0.22, 0.8, 0.24, 1)",
      },
      fontFamily: {
        type: ["var(--font-elite)", "Courier", "monospace"],
        anton: ["var(--font-anton)", "Impact", "sans-serif"],
        marker: ["var(--font-marker)", "cursive"],
        slab: ["var(--font-slab)", "serif"],
        blackletter: ["var(--font-blackletter)", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
