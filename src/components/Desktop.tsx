import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { DESKTOP_ORDER, STATIC_APPS } from "../data";
import DesktopIcon from "./DesktopIcon";
import WindowFrame from "./WindowFrame";
import { useWindowManager } from "../state/WindowManagerContext";
import { renderApp } from "../apps/registry";
import Dot from "./Dot";
import { Pause, Play, ArrowUpRight } from "lucide-react";
export default function Desktop() {
  const { windows, openWindow, isTopWindow } = useWindowManager();
  const desktopRef = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [moving, setMoving] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    if (moving) video.current?.play().catch(() => setMoving(false));
    else video.current?.pause();
  }, [moving]);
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
      <video
        aria-hidden="true"
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        poster="/assets/rain.jpg"
        src="/assets/rain.mp4"
      />
      <section className="identity">
        <small>CAIRO, EG &nbsp; / &nbsp; OPEN TO REMOTE</small>
        <h1>
          Ammar
          <br />
          Altanany<span>.</span>
        </h1>
        <p>Full-stack software engineer</p>
        <button onClick={() => openWindow("projects")}>
          Selected work <ArrowUpRight size={16} />
        </button>
        <a href="/assets/Ammar_Altanany_CV.pdf" download>
          Download CV ↓
        </a>
      </section>
      <button
        className="motion"
        aria-label={moving ? "Pause wallpaper" : "Play wallpaper"}
        onClick={() => setMoving(!moving)}
      >
        {moving ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <Dot moving={moving} />
      <div role="list" className="launchers">
        {DESKTOP_ORDER.map((id) => (
          <DesktopIcon
            key={id}
            label={STATIC_APPS[id].title}
            icon={STATIC_APPS[id].icon}
            onOpen={() => openWindow(id)}
          />
        ))}
      </div>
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
