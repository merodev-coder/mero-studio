import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06020a",
        deep: "#190a26",
        teal: "#3a0f2e",
        win: "#150b1d",
        win2: "#201129",
        edge: "#4d2b5e",
        title: "#3b0d10",
        titletext: "#ffe8cc",
        ink2: "#f0dcc4",
        muted: "#a58bb4",
        accent: "#ff7a1a",
        accentink: "#1c0900",
        link: "#ff9d4d",
        ok: "#8dff4f",
        danger: "#ff2a2a",
      },
      fontFamily: {
        spooky: ["Creepster", "JetBrains Mono", "cursive"],
        ui: ["IBM Plex Sans", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SF Mono", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        win: "0 24px 60px rgba(0,0,0,.7), 0 0 28px rgba(255,122,26,.28)",
        wininactive: "0 12px 30px rgba(0,0,0,.35)",
      },
    },
  },
  plugins: [],
} satisfies Config;
