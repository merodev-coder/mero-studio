import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { useWindowManager } from "../state/WindowManagerContext";

type Kind = "flicker" | "ghost" | "eyes" | "drip" | "glitch" | "whisper" | "jump" | "splat" | "howl" | "pumpkins";

const WHISPERS = [
  "behind you…",
  "you shouldn't have clicked that",
  "he's still in the code",
  "404: your soul was not found",
  "the cursor moved on its own",
  "ammar is not alone in here",
  "git blame: a ghost",
  "it's always the last commit",
];
const SECRETS: Record<string, Kind> = { boo: "ghost", pumpkin: "pumpkins", summon: "jump", howl: "howl", spooky: "glitch", redrum: "drip" };

let audio: AudioContext | null = null;
function sting(freq = 70, len = 0.6, vol = 0.25) {
  try {
    audio = audio ?? new AudioContext();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(freq * 4, audio.currentTime);
    o.frequency.exponentialRampToValueAtTime(freq, audio.currentTime + len);
    g.gain.setValueAtTime(vol, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + len);
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + len);
  } catch { /* audio unavailable */ }
}

/** Random scares + easter eggs. Everything is skipped for reduced-motion users or when scares are switched off. */
export default function Haunt({ active }: { active: boolean }) {
  const reduced = usePrefersReducedMotion();
  const { openWindow } = useWindowManager();
  const [on, setOn] = useState(() => { try { return localStorage.getItem("mero-scares") !== "off"; } catch { return true; } });
  const [fx, setFx] = useState<{ id: number; kind: Kind; x: number; y: number; text?: string }[]>([]);
  const id = useRef(0);
  const moon = useRef(0);
  const cursed = useRef(false);
  const mouse = useRef({ x: 0, y: 0 });
  const [eyes, setEyes] = useState({ x: 0, y: 0 });
  const enabled = on && !reduced;

  const spawn = useCallback((kind: Kind, text?: string, x = Math.random() * 80 + 10, y = Math.random() * 70 + 10, life = 2600) => {
    const n = ++id.current;
    setFx((f) => [...f, { id: n, kind, x, y, text }]);
    window.setTimeout(() => setFx((f) => f.filter((e) => e.id !== n)), life);
  }, []);

  const scare = useCallback((kind: Kind) => {
    if (kind === "flicker") { window.dispatchEvent(new Event("mero:flash")); spawn("flicker", undefined, 0, 0, 900); sting(50, 0.4, 0.12); }
    else if (kind === "glitch") { document.body.classList.add("haunt-glitch"); window.setTimeout(() => document.body.classList.remove("haunt-glitch"), 1000); sting(90, 0.5); }
    else if (kind === "jump") { spawn("jump", undefined, 0, 0, 1100); sting(180, 0.9, 0.4); }
    else if (kind === "ghost") { spawn("ghost", undefined, 0, Math.random() * 50 + 10, 6000); sting(220, 1.4, 0.08); }
    else if (kind === "howl") { spawn("howl", "AWOOOOO!", 50, 25, 3000); window.dispatchEvent(new Event("mero:flash")); sting(120, 1.6, 0.2); }
    else if (kind === "whisper") spawn("whisper", WHISPERS[Math.floor(Math.random() * WHISPERS.length)], 50, 22, 3400);
    else spawn(kind, undefined);
  }, [spawn]);

  // external triggers (terminal, cursed file, Konami)
  useEffect(() => {
    const h = (e: Event) => scare(((e as CustomEvent).detail as Kind) ?? "whisper");
    window.addEventListener("mero:scare", h);
    return () => window.removeEventListener("mero:scare", h);
  }, [scare]);

  // random scare scheduler
  useEffect(() => {
    if (!active || !enabled) return;
    let t = 0;
    const loop = () => {
      t = window.setTimeout(() => {
        const r = Math.random();
        scare(r < 0.2 ? "flicker" : r < 0.38 ? "ghost" : r < 0.55 ? "eyes" : r < 0.68 ? "drip" : r < 0.8 ? "whisper" : r < 0.92 ? "glitch" : "jump");
        loop();
      }, 20000 + Math.random() * 30000);
    };
    const first = window.setTimeout(() => scare("whisper"), 9000);
    loop();
    return () => { clearTimeout(t); clearTimeout(first); };
  }, [active, enabled, scare]);

  // the cursed file appears after a minute
  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => { cursed.current = true; spawn("whisper", "a new file appeared on the desktop…", 50, 22, 4000); window.dispatchEvent(new Event("mero:cursed")); }, 60000);
    return () => clearTimeout(t);
  }, [active, spawn]);

  // typed secrets, right-click splat, eyes that follow the cursor
  useEffect(() => {
    let buf = "";
    const key = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-12);
      for (const [word, kind] of Object.entries(SECRETS)) if (buf.endsWith(word)) { buf = ""; scare(kind); }
      if (buf.endsWith("666")) { buf = ""; openWindow("cursed"); }
    };
    const ctx = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("section,nav,footer")) return;
      e.preventDefault();
      spawn("splat", undefined, (e.clientX / window.innerWidth) * 100, (e.clientY / window.innerHeight) * 100, 5000);
      sting(60, 0.3, 0.15);
    };
    const move = (e: PointerEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("keydown", key);
    window.addEventListener("contextmenu", ctx);
    window.addEventListener("pointermove", move);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("contextmenu", ctx); window.removeEventListener("pointermove", move); };
  }, [scare, spawn, openWindow]);

  useEffect(() => {
    if (!fx.some((f) => f.kind === "eyes")) return;
    const i = window.setInterval(() => setEyes({ ...mouse.current }), 80);
    return () => clearInterval(i);
  }, [fx]);

  const toggle = () => setOn((v) => { const n = !v; try { localStorage.setItem("mero-scares", n ? "on" : "off"); } catch { /* ignore */ } return n; });

  const clickMoon = () => {
    moon.current += 1;
    if (moon.current >= 3) { moon.current = 0; spawn("whisper", "the moon is watching you too", 50, 22, 3500); scare("eyes"); scare("flicker"); }
  };

  if (!active) return null;
  return (
    <>
      <button type="button" onClick={clickMoon} aria-label="Moon" className="fixed left-1/2 top-2 z-[4000] -translate-x-1/2 text-3xl opacity-80 drop-shadow-[0_0_14px_rgba(255,200,120,.8)] transition hover:scale-110">🌕</button>
      <button type="button" onClick={toggle} aria-pressed={on} title="Toggle scares and sound" className="fixed bottom-14 right-2 z-[4000] rounded-md border border-edge bg-ink/80 px-2 py-1 font-mono text-[11px] text-muted hover:text-accent">
        👻 scares: {reduced ? "off (reduced motion)" : on ? "on" : "off"}
      </button>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[8000] overflow-hidden">
        {fx.map((f) => {
          switch (f.kind) {
            case "flicker": return <div key={f.id} className="absolute inset-0 animate-flicker bg-black" />;
            case "ghost": return <div key={f.id} className="absolute text-7xl opacity-60" style={{ top: `${f.y}%`, animation: "ghostfly 6s linear forwards" }}>👻</div>;
            case "eyes": return (
              <div key={f.id} className="absolute flex gap-3" style={{ left: `${f.x}%`, top: `${f.y}%`, animation: "blink 3s infinite" }}>
                {[0, 1].map((i) => (
                  <span key={i} className="relative h-4 w-7 rounded-full bg-[#ffe9a0] shadow-[0_0_16px_#ff2a2a]">
                    <span className="absolute h-2.5 w-2.5 rounded-full bg-danger" style={{ left: 9 + Math.max(-4, Math.min(4, (eyes.x - window.innerWidth * f.x / 100) / 80)), top: 3 + Math.max(-2, Math.min(2, (eyes.y - window.innerHeight * f.y / 100) / 80)) }} />
                  </span>
                ))}
              </div>
            );
            case "drip": return <div key={f.id} className="absolute inset-x-0 top-0 flex justify-around">{[80, 140, 60, 200, 110, 170, 90].map((h, i) => <span key={i} className="w-2 rounded-b-full bg-danger/80" style={{ height: h, animation: `drip ${1 + i * 0.2}s ease-out both` }} />)}</div>;
            case "whisper": return <div key={f.id} className="absolute -translate-x-1/2 font-spooky text-3xl text-danger text-glow animate-flicker" style={{ left: `${f.x}%`, top: `${f.y}%` }}>{f.text}</div>;
            case "howl": return <div key={f.id} className="absolute -translate-x-1/2 font-spooky text-6xl text-accent text-glow" style={{ left: `${f.x}%`, top: `${f.y}%` }}>{f.text}</div>;
            case "jump": return <div key={f.id} className="absolute inset-0 grid place-items-center bg-black"><span className="text-[40vmin] leading-none" style={{ animation: "jump 1s ease-out forwards", filter: "drop-shadow(0 0 40px #ff2a2a)" }}>💀</span></div>;
            case "splat": return <div key={f.id} className="absolute -translate-x-1/2 -translate-y-1/2 text-6xl opacity-80 [filter:hue-rotate(-30deg)_saturate(3)]" style={{ left: `${f.x}%`, top: `${f.y}%` }}>🩸</div>;
            case "pumpkins": return <div key={f.id} className="absolute inset-0">{Array.from({ length: 18 }, (_, i) => <span key={i} className="absolute text-4xl" style={{ left: `${(i * 37) % 100}%`, top: "-10%", animation: `fall ${1.4 + (i % 5) * 0.4}s ease-in forwards` }}>🎃</span>)}</div>;
            default: return null;
          }
        })}
      </div>
    </>
  );
}
