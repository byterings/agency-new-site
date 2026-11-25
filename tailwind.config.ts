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
          ink: "#26362f",
          midnight: "#57685e",
          forest: "#8ba888",
          cyan: "#536b57",
          blue: "#c7d9ed",
          peach: "#f6f7f3",
          gold: "#fdfdfc",
          sage: "#dbe3d3"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"]
      },
      boxShadow: {
        glow: "0 22px 72px rgba(168, 183, 143, 0.2)",
        card: "0 20px 56px rgba(99, 119, 110, 0.14)"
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
