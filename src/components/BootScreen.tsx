import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { useTheme } from "../state/ThemeContext";
import ThemeSwitch from "./ThemeSwitch";

const SPOOKY_STEPS = [
  "digging up /projects",
  "waking experience.log",
  "binding tech-stack.sys",
  "something is watching…",
  "welcome, mortal",
];
const NORMAL_STEPS = [
  "loading /projects",
  "loading experience.log",
  "loading tech-stack.sys",
  "opening about-me.txt",
  "ready",
];

export default function BootScreen({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const [shown, setShown] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const { isHalloween } = useTheme();
  const steps = isHalloween ? SPOOKY_STEPS : NORMAL_STEPS;

  useEffect(() => {
    if (reducedMotion) { finish(); return; }
    if (shown >= steps.length) {
      const t = setTimeout(finish, 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((n) => n + 1), isHalloween ? 620 : 420);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, reducedMotion, steps]);

  function finish() {
    setVisible(false);
    setTimeout(onDone, reducedMotion ? 0 : 500);
  }

  const warn = (line: string) => isHalloween && line.startsWith("something");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="wallpaper-glow fixed inset-0 z-[9999] grid place-items-center overflow-hidden bg-ink"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          role="status"
          aria-live="polite"
        >
          {isHalloween && (
            <>
              {/* blood dripping from the top edge */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex h-[120px] justify-around">
                {[40, 90, 55, 110, 35, 80, 65, 100, 45].map((h, i) => (
                  <span
                    key={i}
                    className="w-[7px] rounded-b-full bg-danger/80"
                    style={{ height: h, animation: `drip ${1.6 + (i % 4) * 0.5}s ease-out both`, animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
              <span aria-hidden="true" className="absolute right-[12%] top-[14%] animate-flicker text-6xl">🌕</span>
              <span aria-hidden="true" className="absolute bottom-[10%] left-[10%] text-5xl opacity-80">🕸️</span>
            </>
          )}

          <div className="w-[min(440px,86vw)]">
            <motion.div
              className="font-headline text-[clamp(44px,11vw,76px)] leading-none text-accent text-glow"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              mero<span className={isHalloween ? "text-danger" : "text-ink2"}>OS</span>{" "}
              {isHalloween && <span className="text-[0.55em]">🎃</span>}
            </motion.div>
            <div className="mt-1 font-mono text-[12px] text-muted">
              {isHalloween ? "samhain edition · haunted portfolio" : "Ammar Altanany · full-stack software engineer"}
            </div>

            <div className="mt-6 min-h-[130px] font-mono text-[13px] leading-7 text-muted">
              {steps.slice(0, shown).map((line) => (
                <motion.div key={line} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
                  <span className={warn(line) ? "text-danger" : "text-ok"}>{warn(line) ? "[ !! ]" : "[ ok ]"}</span> {line}
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={finish}
                className="rounded-md border border-accent/60 px-4 py-2 font-mono text-[13px] text-accent transition-colors hover:bg-accent hover:text-accentink"
              >
                {isHalloween ? "Enter if you dare" : "Open portfolio"}
              </button>
              <ThemeSwitch />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
