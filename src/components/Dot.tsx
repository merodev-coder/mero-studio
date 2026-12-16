import { useEffect, useRef, useState } from "react";
import { Send, X } from "lucide-react";
import { answer, warm, decline } from "../dotAnswers";

export default function Dot({ moving }: { moving: boolean }) {
  const [open, setOpen] = useState(false),
    [busy, setBusy] = useState(false);
  const [input, setInput] = useState(""),
    [reply, setReply] = useState("I’m Dot. Ask me about Ammar!"),
    [count, setCount] = useState(100);
  const [loaded, setLoaded] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null),
    field = useRef<HTMLInputElement>(null),
    bubble = useRef<HTMLParagraphElement>(null);
  const previous = useRef(""),
    motion = useRef({ moving, open, busy });
  motion.current.moving = moving;
  motion.current.open = open;
  motion.current.busy = busy;
  useEffect(() => {
    let disposed = false,
      stop: (() => void) | undefined;
    import("./cat")
      .then(({ mountCat }) => {
        if (!disposed && canvas.current) {
          stop = mountCat(canvas.current, motion.current);
          setLoaded(true);
        }
      })
      .catch(() => setLoaded(false));
    return () => {
      disposed = true;
      stop?.();
    };
  }, []);
  useEffect(() => {
    if (open) {
      warm();
      field.current?.focus();
    }
  }, [open]);
  useEffect(() => {
    if (!open || busy || count >= reply.length) return;
    if (!moving) {
      setCount(reply.length);
      return;
    }
    const timer = setTimeout(() => setCount((n) => n + 1), 18);
    return () => clearTimeout(timer);
  }, [reply, count, open, busy, moving]);
  useEffect(() => {
    if (bubble.current) bubble.current.scrollTop = bubble.current.scrollHeight;
  }, [count]);
  async function ask() {
    if (!input.trim() || busy) return;
    const question = input.trim();
    setBusy(true);
    setInput("");
    field.current?.focus();
    try {
      const [a] = await Promise.all([
        answer(question, previous.current),
        new Promise((r) => setTimeout(r, 700)),
      ]);
      previous.current = a.topic;
      setReply(a.text);
      setCount(0);
    } catch {
      setReply(decline);
      setCount(0);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div
      className={"cat-stage " + (open ? "talking" : moving ? "wander" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
        }
      }}
    >
      <button
        className="dot"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Hide conversation" : "Ask Dot"}
        aria-expanded={open}
        title="Ask Dot about Ammar"
      >
        <canvas
          ref={canvas}
          className={loaded ? "" : "invisible"}
          aria-hidden="true"
        />
        {!loaded && <Companion />}
      </button>
      {open && (
        <aside className="manga" aria-label="Dot">
          <button
            className="close-dot"
            aria-label="Close Dot"
            onClick={() => setOpen(false)}
          >
            <X size={17} />
          </button>
          {busy ? (
            <div className="thinking" role="status" aria-label="Thinking">
              <i />
              <i />
              <i />
            </div>
          ) : (
            <>
              <p ref={bubble} onClick={() => setCount(reply.length)}>
                <span aria-hidden="true">{reply.slice(0, count)}</span>
                <span className="sr-only" aria-live="polite">
                  {reply}
                </span>
              </p>
            </>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask();
            }}
          >
            <input
              ref={field}
              maxLength={200}
              placeholder="Ask about Ammar…"
              aria-label="Ask about Ammar"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button aria-label="Send" disabled={busy || !input.trim()}>
              <Send size={17} />
            </button>
          </form>
        </aside>
      )}
    </div>
  );
}

function Companion() {
  return (
    <svg className="companion" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="fur" x2=".25" y2="1">
          <stop stopColor="#52596a" />
          <stop offset="1" stopColor="#171923" />
        </linearGradient>
      </defs>
      <ellipse cx="48" cy="93" rx="32" ry="4" fill="#020309" opacity=".72" />
      <g
        fill="url(#fur)"
        stroke="#c1cad9"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <path
          className="tail"
          d="M57 78Q77 81 78 68C79 54 97 57 90 68Q86 89 57 86Z"
        />
        <path className="step" d="M31 74L28 86Q18 96 41 92L45 75Z" />
        <path className="step opposite" d="M49 75L53 91Q76 96 65 85L62 74Z" />
        <path d="M32 52Q24 66 28 80Q46 88 65 79L60 51Z" />
        <path className="arm" d="M31 58Q8 67 20 76Q28 79 35 62" />
        <path className="arm opposite" d="M61 58Q83 68 71 77Q63 78 56 64" />
        <path
          fill="#af1228"
          stroke="#ff6473"
          d="M56 53Q72 56 93 42L88 53L98 55Q74 65 56 59Z"
        />
        <path
          fill="#ed3345"
          stroke="#ff7b82"
          d="M24 49L65 48L64 59L37 70L32 60L24 58Z"
        />
        <g className="head">
          <path d="M16 31L15 8Q16 3 34 17Q46 13 57 17Q75 3 76 8L75 32C86 69 3 69 16 31Z" />
          <path
            fill="#ff747b"
            stroke="none"
            d="M20 14L29 21L21 25ZM71 14L62 21L70 25Z"
          />
          <path
            fill="#0a0b14"
            stroke="#727b8c"
            d="M21 39Q21 27 45 29Q69 27 69 39Q68 54 45 53Q22 54 21 39Z"
          />
          <g className="eyes" fill="#fff9e9" stroke="none">
            <ellipse cx="34" cy="40" rx="3.6" ry="6.2" />
            <ellipse cx="56" cy="40" rx="3.6" ry="6.2" />
          </g>
          <path
            fill="none"
            strokeLinecap="round"
            d="M41 46Q43 49 45 46Q47 49 49 46M13 42L6 40M14 46L7 48M77 42L84 40M76 46L83 48"
          />
          <path fill="#ff485c" stroke="none" d="M45 17L49 23L45 28L41 23Z" />
        </g>
      </g>
    </svg>
  );
}
