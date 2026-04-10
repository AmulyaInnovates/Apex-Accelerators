import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        carbon: "#07140B",
        green: "#2D551E",
        depth: "#1D3F17",
        glow: "#B08A55",
        highlight: "#E6D9BC",
        lane: "#CBBE9A",
        asphalt: "#0A0B0A",
        accent: "#D4A843",
        ember: "#C75B39",
        steel: "#3A4A5C",
      },
      borderRadius: {
        sm: "2px",
      },
      fontFamily: {
        heading: ["var(--font-orbitron)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-rajdhani)", "var(--font-geist-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "slide-up": "slide-up 0.7s cubic-bezier(0.2,0.8,0.2,1) forwards",
        "counter-tick": "counter-tick 0.4s ease-out",
        "spin-slow": "spin 18s linear infinite",
        "marquee": "marquee 30s linear infinite",
        "draw-line": "draw-line 2s ease-out forwards",
        "pulse-ring": "pulse-ring 2.5s ease-in-out infinite",
        "chevron-bounce": "chevron-bounce 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(176,138,85,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(176,138,85,0.6)" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "counter-tick": {
          from: { transform: "translateY(8px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "draw-line": {
          from: { strokeDashoffset: "1000" },
          to: { strokeDashoffset: "0" },
        },
        "pulse-ring": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.6" },
          "50%": { transform: "scale(1.15)", opacity: "1" },
        },
        "chevron-bounce": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.5" },
          "50%": { transform: "translateY(8px)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
