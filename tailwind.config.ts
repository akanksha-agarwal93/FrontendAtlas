import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        atlas: {
          bg: "#080b12",
          panel: "#0f1523",
          panelSoft: "#131b2d",
          line: "#243047",
          text: "#e7edf8",
          muted: "#9ba8bd",
          accent: "#38bdf8",
          green: "#34d399",
        },
      },
      boxShadow: {
        glow: "0 0 36px rgba(56, 189, 248, 0.18)",
      },
      keyframes: {
        renderPulse: {
          "0%": { boxShadow: "0 0 0 0 rgba(52, 211, 153, 0.55)" },
          "70%": { boxShadow: "0 0 0 12px rgba(52, 211, 153, 0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(52, 211, 153, 0)" },
        },
      },
      animation: {
        renderPulse: "renderPulse 900ms ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
