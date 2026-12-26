import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F3F3F3",
        ink: "#000000",
        soft: "#4A4A4A",
        faint: "#6C6C6C",
        // Large display text only: 3.1:1 on paper.
        ghost: "#8A8A8A",
        widow: "#C8102E",
      },
      transitionTimingFunction: {
        settle: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
      fontFamily: {
        sans: ["var(--font-host)", "sans-serif"],
      },
      // Sizes track the viewport so the 1440px composition holds its proportions.
      fontSize: {
        small: ["clamp(0.875rem, 1.04vw, 1.125rem)", "1.5"],
        body: ["clamp(1rem, 1.25vw, 1.375rem)", "1.5"],
        lead: ["clamp(1.25rem, 1.67vw, 1.875rem)", "1.38"],
        title: ["clamp(1.375rem, 1.8vw, 2rem)", "1.2"],
        display: ["clamp(2rem, 3.33vw, 3.75rem)", "1.2"],
        contact: ["clamp(1.55rem, 4.45vw, 5rem)", "1.07"],
        name: ["clamp(4.5rem, 9.3vw, 10.5rem)", "0.89"],
        about: ["clamp(7rem, 18.6vw, 21rem)", "0.8"],
      },
    },
  },
  plugins: [],
};

export default config;
