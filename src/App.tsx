import { useEffect, useState } from "react";
import Desktop from "./components/Desktop";
import TaskBar from "./components/TaskBar";
import Effects from "./components/Effects";
import StartMenu from "./components/StartMenu";
import {
  WindowManagerProvider,
  useWindowManager,
} from "./state/WindowManagerContext";

function Shell() {
  const [moving, setMoving] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [startOpen, setStartOpen] = useState(false);
  const { windows, closeWindow } = useWindowManager();
  useEffect(() => {
    if (!startOpen) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        !target.closest("[aria-label='Start menu']") &&
        !target.closest("[aria-haspopup='true']")
      ) {
        setStartOpen(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [startOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (startOpen) {
          setStartOpen(false);
          return;
        }
        const target = document.activeElement;
        if (
          target &&
          (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
        )
          return;
        const visible = windows.filter((w) => !w.minimized);
        if (!visible.length) return;
        const top = visible.reduce((a, b) => (b.zIndex > a.zIndex ? b : a));
        closeWindow(top.id);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [startOpen, windows, closeWindow]);

  const restart = () => {
    setStartOpen(false);
    windows.forEach((w) => closeWindow(w.id));
  };

  return (
    <>
      <Desktop moving={moving} setMoving={setMoving} />
      <Effects />
      <StartMenu
        moving={moving}
        onToggleMotion={() => setMoving(value => !value)}
        open={startOpen}
        onClose={() => setStartOpen(false)}
        onRestart={restart}
      />
      <TaskBar
        startOpen={startOpen}
        onToggleStart={() => setStartOpen((v) => !v)}
      />
    </>
  );
}

export default function App() {
  return (
    <WindowManagerProvider>
      <Shell />
    </WindowManagerProvider>
  );
}
