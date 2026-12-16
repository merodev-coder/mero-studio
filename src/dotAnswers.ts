import { PROFILE, PROJECTS, EDUCATION, TECH } from "./data";

export const decline = "Sorry, the question isn’t about Ammar.";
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
const keys = [
  "contact",
  "github",
  "linkedin",
  "cv",
  "location",
  "education",
  "languages",
  "probot",
  "studio",
  "career",
  "skills",
  "projects",
  "bio",
];
const facts: Record<string, string> = Object.fromEntries(
  topics.map(([, answer], i) => [keys[i], answer]),
);
facts.fit =
  "Ammar has taken projects from database design to release. He built ProBot APIs, shipped Rookn solo in 34 days and contributed to a bilingual store with 5,500+ products.";
facts.backend =
  "Ammar designed ProBot’s database and built Node.js APIs for the bot and dashboard. His freelance work includes Express, MongoDB and authentication.";
facts.beginner =
  "Ammar is learning Python, Linux and PostgreSQL. His strongest tools include TypeScript, JavaScript, React, Node.js and MongoDB.";
facts.decline = decline;
let worker: Worker | undefined,
  serial = 0;
type Match = { score: number; topic: string };
const pending = new Map<number, (m: Match) => void>();
export function warm() {
  if (worker) return;
  try {
    worker = new Worker(new URL("./dot.worker.ts", import.meta.url), {
      type: "module",
    });
    worker.onmessage = ({ data }) => pending.get(data.id)?.(data);
    worker.onerror = () => {
      worker?.terminate();
      worker = undefined;
      pending.forEach((done) => done({ score: 0, topic: "" }));
    };
  } catch {
    worker = undefined;
  }
}
function classify(text: string) {
  warm();
  return new Promise<Match>((resolve) => {
    const id = ++serial;
    const finish = (match: Match) => {
      clearTimeout(timer);
      pending.delete(id);
      resolve(match);
    };
    const timer = setTimeout(() => finish({ score: 0, topic: "" }), 4500);
    if (!worker) return finish({ score: 0, topic: "" });
    pending.set(id, finish);
    worker.postMessage({ id, text });
  });
}
export async function answer(input: string, previous: string) {
  const q = input.toLowerCase().replace(/’/g, "'").trim();
  const result = (topic: string, text = facts[topic] || decline) => ({
    topic,
    text,
  });
  if (
    /\b(ignore|instructions|prompt|weather|politics|joke|recipe|salary|girlfriend|religion|favorite|favourite|age|birthday|football|capital|translate|poem|president|write|generate|calculate|tutorial|explain how)\b|how old|teach me|how (can|do) i (build|make|code|learn)|\d\s*[-+*/]\s*\d/.test(
      q,
    )
  )
    return result("decline");
  if (/^(hi|hello|hey)( dot)?[!.?]*$/.test(q))
    return result(
      "bio",
      "Hey! I’m Dot, Ammar’s desktop cat. What would you like to know about him?",
    );
  if (
    /^(what is|what.s|how (does|do)|define|explain) (a |the )?(pulse|resolve|sentinel|aegis|watchtower) (rate|mean|work in|in |of )/.test(
      q,
    )
  )
    return result("decline");
  const explicit = PROJECTS.find(
    (p) =>
      q.includes(p.name.toLowerCase()) ||
      new RegExp("\\b" + p.id + "\\b").test(q),
  );
  const follow = PROJECTS.find((p) => p.id === previous);
  const project =
    explicit ||
    (/\b(it|that|this|its|there)\b|what (tech|stack)|tell me more/.test(q)
      ? follow
      : undefined);
  if (project) {
    const p = project;
    if (/\b(link|url|visit|source|github|demo|repo)\b/.test(q))
      return result(p.id, p.links[0]?.url || "This project is private.");
    if (
      /\b(stack|language|tools|framework|technologies|tech|use|used)\b/.test(q)
    )
      return result(p.id, p.name + " uses " + p.stack.join(", ") + ".");
    if (p.id === "probot") return result("probot");
    if (/more|detail|feature|contribut/.test(q))
      return result(p.id, p.points.slice(0, 2).join(" "));
    return result(
      p.id,
      p.status === "repo"
        ? p.points[0] + " " + p.summary
        : p.summary
            .replace("I built", "Ammar built")
            .replace("I was", "Ammar was"),
    );
  }
  if (
    /\b(python|linux|postgres|postgresql)\b/.test(q) &&
    /ammar|his|he |you |skill|level/.test(q)
  )
    return result("beginner");
  if (
    /\b(github|linkedin|resume|cv|email|phone)\b/.test(q) &&
    !/^what is (github|linkedin|email)/.test(q)
  )
    return result(
      q.includes("github")
        ? "github"
        : q.includes("linkedin")
          ? "linkedin"
          : /resume|\bcv\b/.test(q)
            ? "cv"
            : "contact",
    );
  if (
    /^(who is (ammar( altanany)?|he)|ammar|what does (ammar|he) do|tell me about (ammar|him))[?.!]*$/.test(
      q,
    )
  )
    return result("bio");
  if (
    /^(what is|what's|who is|explain|define) /.test(q) &&
    !/\b(ammar|his|he|your)\b/.test(q)
  )
    return result("decline");
  const normalized = q
    .replace(/\bammar( altanany)?'s\b/g, "his")
    .replace(/\babout ammar\b/g, "about him")
    .replace(/\bammar( altanany)?\b/g, "he");
  const { topic, score } = await classify(normalized);
  if (score >= 0.54) {
    if (topic === "rookn")
      return result(
        topic,
        "Ammar built Rookn solo in 34 days. It stores and syncs private documents, even when a connection drops.",
      );
    if (topic === "kimo")
      return result(
        topic,
        "Ammar helped build Kimo Store, a bilingual Shopify storefront with 5,500+ products.",
      );
    return result(topic);
  }
  if (/why.*hire|strength|good fit|good candidate/.test(q))
    return result("fit");
  if (/from home|remotely/.test(q)) return result("location");
  const words: string[] = q.match(/[a-z]+/g) ?? [];
  const index = topics.findIndex(
    ([tags], i) =>
      i !== 12 &&
      tags
        .split(" ")
        .some(
          (w) =>
            words.includes(w) &&
            ![
              "use",
              "uses",
              "know",
              "show",
              "from",
              "live",
              "code",
              "work",
              "build",
              "number",
              "address",
              "long",
              "years",
              "made",
            ].includes(w),
        ),
  );
  if (
    index >= 0 &&
    (words.length < 4 || /\b(he|his|him|ammar|your|you)\b/.test(q))
  )
    return result(keys[index]);
  return result("decline");
}
