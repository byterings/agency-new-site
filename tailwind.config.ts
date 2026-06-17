import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        border: "var(--border)",
        panel: "var(--panel)",
        accent: "var(--accent)",
        brand: {
          ink: "#163126",
          midnight: "#214636",
          forest: "#28513f",
          cyan: "#7ed957",
          blue: "#b6e67c",
          peach: "#f3db84",
          gold: "#efe8b3",
          sage: "#dbe8cf"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"]
      },
      boxShadow: {
        glow: "0 22px 72px rgba(126, 217, 87, 0.18)",
        card: "0 22px 64px rgba(46, 73, 54, 0.16)"
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
