import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { DESKTOP_ORDER, STATIC_APPS } from "../data";
import DesktopIcon from "./DesktopIcon";
import WindowFrame from "./WindowFrame";
import { useWindowManager } from "../state/WindowManagerContext";
import { renderApp } from "../apps/registry";
import { useTheme } from "../state/ThemeContext";

// Three.js is only needed for the Halloween wallpaper, so it loads on demand.
const SceneBackground = lazy(() => import("./SceneBackground"));

export default function Desktop() {
  const { windows, openWindow, isTopWindow } = useWindowManager();
  const { isHalloween } = useTheme();
  const desktopRef = useRef<HTMLDivElement>(null);
  const [cursed, setCursed] = useState(false);
  useEffect(() => {
    const on = () => setCursed(true);
    window.addEventListener("mero:cursed", on);
    return () => window.removeEventListener("mero:cursed", on);
  }, []);

  return (
    <main
      aria-label="Desktop"
      className="fixed inset-x-0 overflow-hidden bg-[linear-gradient(160deg,theme(colors.deep),theme(colors.ink)_70%)]"
      style={{
        top: "env(safe-area-inset-top, 0px)",
        bottom: "calc(46px + env(safe-area-inset-bottom, 0px))",
      }}
      ref={desktopRef}
    >
      <div aria-hidden="true" className="wallpaper-glow pointer-events-none absolute inset-0 z-0" />
      {isHalloween && (
        <Suspense fallback={null}>
          <SceneBackground />
        </Suspense>
      )}
      <div aria-hidden="true" className="wallpaper-dots pointer-events-none absolute inset-0 z-0" />

      <div
        role="list"
        className="absolute left-2.5 right-0 top-3.5 z-[1] grid grid-flow-col content-start gap-1"
        style={{ gridTemplateRows: "repeat(auto-fill, 104px)", gridAutoColumns: "100px", bottom: 10 }}
      >
        {DESKTOP_ORDER.map((id) => (
          <DesktopIcon key={id} label={STATIC_APPS[id].title} icon={STATIC_APPS[id].icon} onOpen={() => openWindow(id)} />
        ))}
        {isHalloween && cursed && <DesktopIcon label={STATIC_APPS.cursed.title} icon="skull" onOpen={() => openWindow("cursed")} />}
      </div>

      <aside className="pointer-events-none absolute right-3 top-3 z-0 hidden max-w-[230px] rotate-[1.5deg] rounded-lg bg-accent px-3.5 py-3 text-[13px] leading-relaxed text-accentink shadow-[0_10px_24px_rgba(0,0,0,0.25)] sm:block">
        <strong className="font-headline block text-[20px]">{isHalloween ? "Welcome, mortal." : "Welcome."}</strong>
        Double-click a file to open it.
        <br />
        {isHalloween ? "Psst: some things only appear if you wait… or type them." : "Start with about-me.txt or the Projects folder."}
      </aside>
      <aside className="pointer-events-none absolute bottom-3.5 right-3 z-0 max-w-[200px] rounded-lg bg-accent px-3.5 py-3 text-[13px] leading-relaxed text-accentink shadow-[0_10px_24px_rgba(0,0,0,0.25)] sm:hidden">
        <strong className="font-headline block text-[20px]">{isHalloween ? "Welcome, mortal." : "Welcome."}</strong>
        {isHalloween ? "Tap a file to open it. Don't look behind you." : "Tap a file to open it."}
      </aside>

      <div className="pointer-events-none absolute inset-0">
        <AnimatePresence>
          {windows.map((w) => (
            // Keying on the fullscreen state too forces a clean remount when a
            // window is maximised/restored, which resets Framer Motion's internal
            // drag transform instead of fighting with the new layout.
            <WindowFrame
              key={`${w.id}-${w.maximized ? "full" : "normal"}`}
              win={w}
              isActive={!w.minimized && isTopWindow(w.id)}
              desktopRef={desktopRef}
            >
              {renderApp(w.id)}
            </WindowFrame>
          ))}
        </AnimatePresence>
      </div>
    </main>
  );
}
