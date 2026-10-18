import { useEffect, useState } from "react";
import { PROFILE } from "../data";
import { useWindowManager } from "../state/WindowManagerContext";
import { useIsMobile } from "../hooks/useMediaQuery";
import { useTheme } from "../state/ThemeContext";
import ThemeSwitch from "./ThemeSwitch";

interface Props {
  startOpen: boolean;
  onToggleStart: () => void;
}

export default function TaskBar({ startOpen, onToggleStart }: Props) {
  const { windows, focusWindow, minimizeWindow, isTopWindow } = useWindowManager();
  const [time, setTime] = useState(() => formatTime());
  const isMobile = useIsMobile();
  const { isHalloween } = useTheme();

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer
      className="fixed inset-x-0 bottom-0 z-[5000] flex items-center gap-2 border-t border-edge2 bg-bar/90 px-2 text-titletext backdrop-blur-md"
      style={{ height: "calc(46px + env(safe-area-inset-bottom, 0px))", paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={startOpen}
        onClick={onToggleStart}
        className="inline-flex h-[34px] items-center gap-2 rounded-md bg-accent px-3.5 text-[13.5px] font-semibold text-accentink hover:bg-link"
      >
        <span className="h-2.5 w-2.5 rounded-[3px] bg-accentink" aria-hidden="true" />
        {isHalloween ? "🎃 Start" : "Start"}
      </button>

      <div className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto scroll-slim">
        {windows.map((w) => {
          const active = !w.minimized && isTopWindow(w.id);
          return (
            <button
              key={w.id}
              type="button"
              role="listitem"
              onClick={() => (w.minimized || active ? focusWindow(w.id) : minimizeWindow(w.id))}
              className={[
                "h-[34px] flex-shrink-0 overflow-hidden text-ellipsis whitespace-nowrap rounded-md border-b-2 px-2.5 font-mono text-xs",
                active
                  ? "border-accent bg-white/[0.16] text-titletext"
                  : "border-transparent bg-white/[0.06] text-titletext hover:bg-white/[0.12]",
              ].join(" ")}
              style={{ flexBasis: isMobile ? 110 : 170 }}
            >
              {w.title}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 pr-1 text-[12.5px]">
        <ThemeSwitch compact={isMobile} />
        {!isMobile && (
          <a href={PROFILE.github} target="_blank" rel="noopener" className="text-titletext hover:text-accent">
            GitHub
          </a>
        )}
        {!isMobile && (
          <a href={PROFILE.linkedin} target="_blank" rel="noopener" className="text-titletext hover:text-accent">
            LinkedIn
          </a>
        )}
        <time className="font-mono">{time}</time>
      </div>
    </footer>
  );
}

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
