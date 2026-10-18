import type { Config } from "tailwindcss";

/** Every colour is a CSS variable (space-separated RGB) so the whole OS can swap themes via [data-theme]. */
const c = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: c("ink"), // page / wallpaper base
        deep: c("deep"), // wallpaper gradient start
        win: c("win"), // window body
        win2: c("win2"), // secondary surface
        edge: c("edge"), // borders
        edge2: c("edge2"), // borders on the taskbar
        title: c("title"), // active title bar
        titleoff: c("titleoff"), // inactive title bar
        titletext: c("titletext"), // text on title bar / taskbar
        bar: c("bar"), // taskbar
        panel: c("panel"), // start menu
        pane: c("pane"), // log-style panes
        term: c("term"), // terminal / game
        ink2: c("ink2"), // body text
        muted: c("muted"),
        icontext: c("icontext"), // desktop icon labels (sit on the wallpaper)
        tint: c("tint"), // hover / card overlay base
        accent: c("accent"),
        accentink: c("accentink"),
        link: c("link"), // accent hover
        ok: c("ok"),
        danger: c("danger"),
        statuslive: c("statuslive"),
        statusrepo: c("statusrepo"),
        statusprivate: c("statusprivate"),
      },
      fontFamily: {
        spooky: ["Creepster", "JetBrains Mono", "cursive"],
        display: ["var(--font-display)"],
        ui: ["IBM Plex Sans", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SF Mono", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        win: "var(--shadow-win)",
        wininactive: "var(--shadow-wininactive)",
      },
    },
  },
  plugins: [],
} satisfies Config;
