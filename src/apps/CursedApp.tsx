import { useEffect, useState } from "react";

const MSG = [
  "I told you not to open this.",
  "",
  "You've been on this page for a while now.",
  "Do you hear the fan spinning faster?",
  "",
  "Ammar didn't write the next line.",
  "It was already here.",
  "",
  "Look behind you.",
];

/** Easter egg: a typed-out creepy note that ends with a jump scare. */
export default function CursedApp() {
  const [text, setText] = useState("");
  useEffect(() => {
    const full = MSG.join("\n");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setText(full.slice(0, i));
      if (i >= full.length) {
        window.clearInterval(id);
        window.setTimeout(() => window.dispatchEvent(new CustomEvent("mero:scare", { detail: "jump" })), 900);
      }
    }, 70);
    return () => window.clearInterval(id);
  }, []);
  return (
    <pre className="h-full whitespace-pre-wrap bg-[#120305] p-5 font-mono text-[13px] leading-7 text-danger text-glow">
      {text}
      <span className="animate-flicker">▌</span>
    </pre>
  );
}
