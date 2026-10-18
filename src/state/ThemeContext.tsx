import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Theme = "halloween" | "normal";

/** Which theme a first-time visitor sees. Change to "normal" for a plain default. */
export const DEFAULT_THEME: Theme = "halloween";
const STORAGE_KEY = "mero-theme";

const FAVICON: Record<Theme, string> = {
  halloween:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%8E%83%3C/text%3E%3C/svg%3E",
  normal:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%231e293b'/%3E%3Ctext x='50' y='66' font-size='44' font-family='sans-serif' font-weight='700' text-anchor='middle' fill='white'%3EAA%3C/text%3E%3C/svg%3E",
};
const THEME_COLOR: Record<Theme, string> = { halloween: "#06020a", normal: "#ecf0f7" };
const TITLE: Record<Theme, string> = {
  halloween: "Ammar Altanany — Full-Stack Software Engineer 🎃",
  normal: "Ammar Altanany — Full-Stack Software Engineer",
};

function readStored(): Theme {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "normal" || v === "halloween" ? v : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

interface ThemeValue {
  theme: Theme;
  isHalloween: boolean;
  setTheme: (t: Theme) => void;
  toggleHalloween: () => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readStored);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.title = TITLE[theme];
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
    document.getElementById("favicon")?.setAttribute("href", FAVICON[theme]);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  const setTheme = useCallback((t: Theme) => setThemeState(t), []);
  const toggleHalloween = useCallback(() => setThemeState((t) => (t === "halloween" ? "normal" : "halloween")), []);

  const value = useMemo(
    () => ({ theme, isHalloween: theme === "halloween", setTheme, toggleHalloween }),
    [theme, setTheme, toggleHalloween]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
