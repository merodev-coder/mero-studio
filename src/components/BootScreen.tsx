import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";

const STEPS = [
  "digging up /projects",
  "waking experience.log",
  "binding tech-stack.sys",
  "something is watching…",
  "welcome, mortal",
];

export default function BootScreen({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const [shown, setShown] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) { finish(); return; }
    if (shown >= STEPS.length) {
      const t = setTimeout(finish, 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((n) => n + 1), 620);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, reducedMotion]);

  function finish() {
    setVisible(false);
    setTimeout(onDone, reducedMotion ? 0 : 500);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] grid place-items-center overflow-hidden bg-ink"
          style={{ backgroundImage: "radial-gradient(700px 500px at 50% 40%, rgba(255,122,26,.18), transparent 70%), radial-gradient(500px 400px at 85% 10%, rgba(255,42,42,.14), transparent 70%)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          role="status"
          aria-live="polite"
        >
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
          <span aria-hidden="true" className="absolute right-[12%] top-[14%] text-6xl animate-flicker">🌕</span>
          <span aria-hidden="true" className="absolute bottom-[10%] left-[10%] text-5xl opacity-80">🕸️</span>

          <div className="w-[min(440px,86vw)]">
            <motion.div
              className="font-spooky text-[clamp(44px,11vw,76px)] leading-none tracking-wide text-accent text-glow"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              mero<span className="text-danger">OS</span> <span className="text-[0.55em]">🎃</span>
            </motion.div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.35em] text-muted">samhain edition · haunted portfolio</div>

            <div className="mt-6 min-h-[130px] font-mono text-[13px] leading-7 text-[#b79cc4]">
              {STEPS.slice(0, shown).map((line) => (
                <motion.div key={line} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
                  <span className={line.startsWith("something") ? "text-danger" : "text-ok"}>
                    {line.startsWith("something") ? "[ !! ]" : "[ ok ]"}
                  </span>{" "}
                  {line}
                </motion.div>
              ))}
            </div>

            <button
              type="button"
              onClick={finish}
              className="mt-4 rounded-md border border-accent/60 px-4 py-2 font-mono text-[13px] text-accent transition-colors hover:bg-accent hover:text-accentink"
            >
              Enter if you dare
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
