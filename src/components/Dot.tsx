import { useState } from "react";
import { Send, X } from "lucide-react";
import { PROFILE, PROJECTS, EDUCATION, TECH } from "../data";

const decline = "Sorry, the question isn’t about Ammar.";
const topics: [string, string][] = [
  [
    "email address mail contact hire reach phone number touch call message",
    PROFILE.email + " · " + PROFILE.phone,
  ],
  ["github repositories repos", PROFILE.github],
  ["linkedin", PROFILE.linkedin],
  [
    "resume cv download",
    "Use Download CV on the desktop for Ammar’s one-page résumé.",
  ],
  [
    "lives live based location from remote available availability city located egypt cairo",
    "Ammar is based in Cairo, Egypt and is open to remote work.",
  ],
  [
    "education degree school university college studying study studied graduation graduate",
    EDUCATION.degree + " · " + EDUCATION.school + " · " + EDUCATION.period,
  ],
  ["speak spoken english arabic", "Ammar speaks native Arabic and B2 English."],
  [
    "probot discord",
    "Ammar spent one year as a backend developer at ProBot. He designed the database schema and built Node.js APIs for the bot and dashboard using Eris.",
  ],
  [
    "freelance freelancer company studio business founder",
    "Ammar has run his own freelance studio for six months. Before ProBot, he freelanced for eight months.",
  ],
  [
    "experience experiences works worked history career years long jobs background employment",
    "Ammar has 2+ years of experience, including eight months freelancing, a year in backend development at ProBot and six months running his own studio.",
  ],
  [
    "skills skill stack tech technologies tools languages frameworks programming api apis code coding javascript typescript python linux postgresql sql react mongodb next node html css tailwind js ts databases know use uses",
    TECH.map((t) => t.group + " — " + t.items.join(", ")).join(". "),
  ],
  [
    "projects project portfolio websites apps built build made show examples work",
    "Ammar shipped Rookn solo in 34 days and helped build Kimo Store. Open Selected work for " +
      PROJECTS.length +
      " projects, including five open-source customizations.",
  ],
  [
    "ammar altanany name about role developer engineer job introduction introduce",
    "Ammar Altanany is a full-stack engineer in Cairo. He builds Node.js backends and React applications and runs his own studio.",
  ],
];
const fillers = new Set(
  "what who where how when which why is s are can could would do does did has have had be in at on of for with to as the a an his he him you your me tell give share more please and i get much any there kind current currently professional software development full stack backend frontend main best previous past hi hello hey it specializing specialize specializes proficient good using used part contribute contributed been doing some like list example many building companies clients start working place fullstack end back front strong strongest primary".split(
    " ",
  ),
);
const projects = PROJECTS.filter((p) => p.id !== "probot");
const words = (s: string): string[] =>
  s.toLowerCase().match(/[a-z0-9]+/g) ?? [];
const tags = topics.map(([keys]) => keys.split(" "));
const allowed = new Set([
  ...tags.flat(),
  ...projects.flatMap((p) => words(p.name)),
  ...fillers,
]);

// The model can select a topic only. Never display generated text.
type LocalModel = {
  availability(): Promise<string>;
  create(): Promise<{ prompt(text: string): Promise<string>; destroy(): void }>;
};
export async function answer(input: string) {
  const tokens = words(input);
  if (
    /^(who is (he|this)|tell me about (him|yourself)|what does (he|ammar) do|what do you do|introduce yourself)[?.!]*$/i.test(
      input,
    )
  )
    return topics[topics.length - 1][1];
  if (
    !tokens.length ||
    tokens.some((w) => !allowed.has(w)) ||
    /[^a-z0-9 .’'?!,-]/i.test(input)
  )
    return decline;
  const project = projects.find((p) =>
    words(p.name).every((w) => tokens.includes(w)),
  );
  if (project)
    return project.name + " · " + project.kind + ". " + project.summary;
  if (
    tokens.every((w) => fillers.has(w) || w === "ammar") &&
    !/who|about|^ammar$/i.test(input)
  )
    return decline;
  const candidates = tags.flatMap((keys, i) =>
    keys.some((k) => tokens.includes(k)) ? [i] : [],
  );
  if (!candidates.length) return decline;
  if (
    !tokens.some((t) =>
      [
        "ammar",
        "altanany",
        "he",
        "his",
        "him",
        "your",
        "you",
        "probot",
      ].includes(t),
    ) &&
    tokens.length > 5
  )
    return decline;
  if (
    /^(what is|who is|how to|what['’]s|how do) /i.test(input) &&
    !/ammar|altanany|his |your |probot|\b(he|him|you|contact)\b/i.test(input)
  )
    return decline;
  const priority = [
    "speak",
    "remote",
    "probot",
    "projects",
    "skills",
    "experience",
    "contact",
  ].find((tag) => tokens.includes(tag));
  if (priority && candidates.length > 1)
    return topics[tags.findIndex((group) => group.includes(priority))][1];
  const fallback = topics[candidates[0]][1];
  const model = (window as Window & { LanguageModel?: LocalModel })
    .LanguageModel;
  if (!model) return fallback;
  async function classify(api: LocalModel) {
    if ((await api.availability()) !== "available") return fallback;
    const session = await api.create();
    try {
      const selection = await session.prompt(
        "Choose the topic of this portfolio question about Ammar. Reply with only its numeric ID, or -1 for unrelated questions. " +
          candidates.map((i) => i + " " + topics[i][0]).join(" | ") +
          " Question: " +
          input,
      );
      if (selection.trim() === "-1") return decline;
      const id = Number(selection.trim());
      return candidates.includes(id) ? topics[id][1] : fallback;
    } finally {
      session.destroy();
    }
  }
  return Promise.race([
    classify(model).catch(() => fallback),
    new Promise<string>((resolve) => setTimeout(() => resolve(fallback), 3000)),
  ]);
}

export default function Dot({ moving }: { moving: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState(
    "I’m Dot. Ask me about Ammar’s work, skills or experience.",
  );
  const [busy, setBusy] = useState(false);
  async function ask(q: string) {
    if (!q.trim() || busy) return;
    setBusy(true);
    setQuery("");
    try {
      setReply(await answer(q.trim()));
    } finally {
      setBusy(false);
    }
  }
  if (!open)
    return (
      <button
        className={"dot " + (moving ? "wander" : "")}
        onClick={() => setOpen(true)}
        aria-label="Ask Dot"
      >
        <i />
        Ask Dot
      </button>
    );
  return (
    <aside
      className="chat"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          setOpen(false);
        }
      }}
    >
      <header>
        <i />
        Dot · Portfolio assistant
        <button aria-label="Close Dot" onClick={() => setOpen(false)}>
          <X size={18} />
        </button>
      </header>
      <p aria-live="polite">{busy ? "Thinking…" : reply}</p>
      {["Experience", "Projects", "Skills", "Contact"].map((q) => (
        <button key={q} disabled={busy} onClick={() => ask(q)}>
          {q}
        </button>
      ))}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(query);
        }}
      >
        <input
          autoFocus
          maxLength={180}
          aria-label="Ask about Ammar"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about Ammar…"
        />
        <button aria-label="Send" disabled={busy}>
          <Send size={18} />
        </button>
      </form>
    </aside>
  );
}
