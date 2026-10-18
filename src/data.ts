import type { Profile, Project, TechGroup, StaticAppId, AppMeta, ExperienceItem } from "./types";

export const PROFILE: Profile = {
  name: "Ammar Altanany",
  role: "Full-stack software engineer",
  stackLine: "MERN, Next.js, Node.js, Go",
  city: "Cairo, Egypt (open to remote)",
  site: "https://mero-studio.vercel.app",
  email: "merodev1310@gmail.com",
  phone: "+20 101 704 4628",
  github: "https://github.com/merodev-coder",
  linkedin: "https://www.linkedin.com/in/ammar-altanany-8642a9309/",
  cv: "/assets/Ammar_Altanany_CV.pdf",
};

export const SUMMARY =
  "Full-stack engineer with 5+ years of experience across Probot, Loolify and freelance work. Spent 3 years on Probot, a Discord bot used in 10M+ servers, owning its database and APIs. Builds with MERN, Next.js and Go; built Rookn solo in 34 days.";

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Full-Stack Developer",
    company: "Loolify",
    period: "Aug 2025 – Present",
    note: "Remote",
    points: [
      "Built and shipped Rookn (rookn.app) solo in 34 days: an Arabic-first web app with a right-to-left interface where students keep certificates, official papers and CVs in searchable folders and tags, private to each user. Stack: Next.js, Node.js, Express, MongoDB.",
      "Designed an offline-first flow: changes are saved on the device first and synced when the connection returns, across phone and desktop, with full Excel export and restore.",
      "Implemented secure sign-in with hashed passwords plus Google and Discord OAuth.",
      "Built Kimo Store (kimostore.net), Mar 2026 – Present: a bilingual English/Arabic Shopify storefront with 5,500+ products, search, wishlist, product compare and installment options.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Probot (Discord Bot)",
    period: "May 2023 – May 2025",
    note: "Remote",
    points: [
      "Built the connection between the Next.js website and dashboard, the backend and the Discord bot, on a product used in 10M+ servers.",
      "Continued to own the database structure and all the APIs that the website, the dashboard and the bot depend on.",
      "Built website and dashboard interfaces with Next.js, React and Tailwind CSS, using Radix UI for accessible components and AOS for animations.",
    ],
  },
  {
    title: "Backend Developer",
    company: "Probot (Discord Bot)",
    period: "May 2022 – May 2023",
    note: "Remote",
    points: [
      "Designed the database structure for a Discord bot used in 10M+ servers.",
      "Built the backend APIs for the bot and the dashboard with Node.js and Eris (Discord API).",
    ],
  },
  {
    title: "Freelance Full-Stack Developer",
    company: "Freelance",
    period: "Mar 2021 – Apr 2022",
    note: "Remote",
    points: [
      "Shipped a support-ticket bot for a client (Node.js, Discord.js, MongoDB) with dynamic channel creation, transcript generation, secure permission handling, and persistent logs and analytics.",
      "Delivered client products end-to-end with React and Node.js/Express, including authentication, REST APIs, MongoDB schemas and deployment.",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor's Degree in Computer Science",
  school: "Helwan International Technological University (HITU)",
  period: "Expected graduation 2028",
  note: "Includes cybersecurity coursework.",
};

export const LANGUAGES = [
  { name: "Arabic", level: "native" },
  { name: "English", level: "B2" },
];

export const PROJECTS: Project[] = [
  {
    id: "rookn",
    file: "Rookn.proj",
    name: "Rookn",
    kind: "Arabic-first web app · Loolify",
    status: "live",
    summary:
      "An Arabic-first web app with a right-to-left interface where students keep certificates, official papers and CVs in searchable folders and tags, private to each user. I built and shipped it solo in 34 days.",
    points: [
      "Offline-first: changes are saved on the device first and synced when the connection returns, across phone and desktop.",
      "Full Excel export and restore, so users always own their data.",
      "Secure sign-in with hashed passwords plus Google and Discord OAuth.",
      "Searchable folders and tags, private to each user.",
    ],
    stack: ["Next.js", "Node.js", "Express", "MongoDB", "OAuth", "RTL"],
    links: [{ label: "Visit rookn.app", url: "https://rookn.app", hot: true }],
  },
  {
    id: "kimo",
    file: "kimostore.net.proj",
    name: "Kimo Store",
    kind: "E-commerce · Electronics · Loolify",
    status: "live",
    summary:
      "A bilingual English/Arabic Shopify storefront for a large Egyptian electronics retailer, with 5,500+ products, selling computers, laptops, phones, home appliances, networking gear and CCTV systems.",
    points: [
      "5,500+ products with deep category menus, search, wishlist and product compare.",
      "Installment options and hot-deals sections with discounts, countdowns and promo codes.",
      "English and Arabic storefront.",
      "Built by a team; I was one of the developers on it, not the sole author. In development since Mar 2026.",
    ],
    stack: ["Shopify", "E-commerce", "Bilingual EN / AR"],
    links: [{ label: "Visit live site", url: "https://kimostore.net/", hot: true }],
  },
  {
    id: "probot",
    file: "Probot.proj",
    name: "Probot",
    kind: "Discord bot · 3 years",
    status: "private",
    summary:
      "A Discord bot used in 10M+ servers. I joined as a backend developer in May 2022, moved to full-stack in May 2023, and stayed until May 2025, owning its database and APIs.",
    points: [
      "Designed the database structure for a bot used in 10M+ servers.",
      "Built the backend APIs for the bot and the dashboard with Node.js and Eris (Discord API).",
      "Built the connection between the Next.js website and dashboard, the backend and the bot.",
      "Built website and dashboard interfaces with Next.js, React and Tailwind CSS, using Radix UI for accessible components and AOS for animations.",
    ],
    stack: ["Node.js", "Eris", "Next.js", "React", "Tailwind CSS", "Radix UI", "Database design"],
    links: [],
  },
  {
    id: "goflow",
    file: "GoFlow.proj",
    name: "GoFlow",
    kind: "Distributed task queue",
    status: "repo",
    summary:
      "An asynchronous job-processing engine written in Go. You send a job over a REST API, and a pool of workers runs it, retries it if it fails, and reports on it. Several instances can run side by side without processing the same job twice.",
    points: [
      "Goroutines, channels and context cancellation, with a worker pool that scales up and down based on live queue depth and latency.",
      "Redis distributed locking (SET NX PX) and deduplication prevent duplicate execution across service instances.",
      "Exponential-backoff retries with jitter, a dead-letter queue, and panic recovery that never crashes the host process.",
      "Versioned REST API (/api/v1) with API-key auth, health and readiness probes, delayed jobs, and manual replay of dead-lettered jobs.",
      "PostgreSQL audit log, 7 Prometheus metrics and a 6-panel Grafana dashboard for latency, errors and worker utilization.",
      "One command starts the whole stack (app, Redis, Postgres, Prometheus, Grafana) with Docker Compose.",
    ],
    stack: ["Go", "Redis", "PostgreSQL", "Gin / Fiber", "Docker", "Prometheus", "Grafana"],
    links: [{ label: "View on GitHub", url: "https://github.com/merodev-coder/GoFlow", hot: true }],
  },
  {
    id: "discordguard",
    file: "DiscordGuard-Core.proj",
    name: "DiscordGuard-Core",
    kind: "Event-driven security bot",
    status: "repo",
    summary:
      "A Discord security bot that spots raids, scam messages and phishing links in real time. Event intake and event processing are split into two services, so heavy traffic can't stall the bot's connection to Discord.",
    points: [
      "Events are ingested into Redis Streams in under 1 ms and processed in consumer-group worker pools, which prevents gateway heartbeat drops under heavy load.",
      "Three protection layers: a Redis rolling-window rate limiter, a Levenshtein-based link resolver, and an embedding-based AI scanner with a regex fallback.",
      "Raid protection detects machine-speed admin actions and triggers an automatic lockdown.",
      "Every action is logged permanently to MongoDB, with per-server thresholds, whitelists and daily stats.",
      "Zod-validated config, graceful shutdown, Vitest tests, Docker Compose and a Turborepo monorepo.",
    ],
    stack: ["TypeScript", "Node.js", "Discord.js", "Redis Streams", "MongoDB", "Zod", "Vitest", "Docker"],
    links: [{ label: "View on GitHub", url: "https://github.com/merodev-coder/DiscordGuard-Core", hot: true }],
  },
  {
    id: "luxor",
    file: "luxorandaswan.com.proj",
    name: "Luxor and Aswan Travel",
    kind: "Client website · Travel",
    status: "live",
    summary:
      "A multilingual website for a licensed Egyptian tour operator selling private Egypt tours, luxury Nile cruises and tailor-made trips. Visitors compare packages and cruises, then enquire through a tailor-made trip form or WhatsApp.",
    points: [
      "Package and cruise pages with prices, durations and highlights.",
      "Available in 7 languages: English, French, German, Spanish, Italian, Portuguese and Russian.",
      "Tailor-made trip inquiry flow and WhatsApp contact.",
      "Destination pages for Egypt, Jordan, Dubai, Morocco, Oman, Turkey and African safaris.",
    ],
    stack: ["Multilingual", "Landing pages", "SEO", "WhatsApp"],
    links: [{ label: "Visit live site", url: "https://www.luxorandaswan.com/", hot: true }],
  },
  {
    id: "whatsapp-ai",
    file: "whatsapp-ai-agent.proj",
    name: "WhatsApp AI Agent",
    kind: "AI customer-support automation",
    status: "private",
    summary:
      "An AI customer-support agent for pharmacies and other businesses. It replies to customer WhatsApp messages in real time, using knowledge specific to each client's business.",
    points: [
      "Per-client business knowledge, so each company gets answers about its own products and services.",
      "Two-way messaging through the WhatsApp Business API.",
      "LLM pipeline with prompt and context management for accurate, low-latency replies.",
      "Fully custom-coded, with no low-code tools like n8n.",
    ],
    stack: ["Node.js", "WhatsApp Business API", "LLM", "MongoDB"],
    links: [],
  },
  {
    id: "edgy",
    file: "Edgy-Ticket.proj",
    name: "Edgy-Ticket",
    kind: "Support ticket bot · Freelance",
    status: "repo",
    summary:
      "A customer-support ticket bot for Discord, built and deployed for a client. Members open a ticket and get a private channel with the support team; when it closes, a transcript is saved.",
    points: [
      "Dynamic channel creation for each ticket.",
      "Transcript generation when a ticket closes.",
      "Secure permission handling so only the right people see each ticket.",
      "Persistent logs and analytics.",
    ],
    stack: ["Node.js", "Discord.js", "MongoDB"],
    links: [{ label: "View on GitHub", url: "https://github.com/merodev-coder/Edgy-ticket", hot: true }],
  },
  {
    id: "imeo",
    file: "imeo-eg.net.proj",
    name: "IMEO Engineering",
    kind: "Client website · Corporate",
    status: "live",
    summary:
      "The company website of an integrated mechanical engineering consultancy in Egypt. It presents their services, clients, project galleries by industry and country, and a careers page.",
    points: [
      "Service pages covering engineering design, tender documents, site supervision and project management.",
      "Project sections by industry (petroleum, aviation, food and beverage) and photo galleries by country.",
      "Client testimonials, careers page and contact page.",
      "Runs on WordPress so the team can update content themselves.",
    ],
    stack: ["WordPress", "Corporate site", "Content workflow"],
    links: [{ label: "Visit live site", url: "https://imeo-eg.net/", hot: true }],
  },
  {
    id: "malvin",
    file: "webmalvin.com.proj",
    name: "MALVIN",
    kind: "E-commerce · Fashion · Team project",
    status: "live",
    summary:
      "An Arabic online clothing store selling t-shirts, hoodies, pants and shorts, built on the Salla e-commerce platform. It was built by a team, and I was one of the developers on it.",
    points: [
      "Arabic (right-to-left) storefront with category pages for t-shirts, hoodies, pants and shorts.",
      "Homepage with banners, featured categories, latest products and a brand story.",
      "Return and exchange policy page and shipping information.",
      "Runs on Salla. Built by a team; I was one of the developers, not the sole author.",
    ],
    stack: ["Salla", "E-commerce", "Arabic (RTL)"],
    links: [{ label: "Visit live site", url: "https://webmalvin.com/", hot: true }],
  },
  {
    id: "ultimate-bot",
    file: "ultimate-bot.proj",
    name: "Ultimate Bot",
    kind: "High-concurrency Discord bot",
    status: "private",
    summary:
      "A Discord bot in Go, tuned for low latency and small CPU and memory use. It leans on Go's lightweight concurrency to handle webhooks and WebSocket payloads under simulated high load.",
    points: [
      "Goroutine-based processing of webhook and WebSocket events.",
      "Optimised for reduced CPU and memory footprint.",
      "Tested under simulated high load.",
    ],
    stack: ["Go", "DiscordGo"],
    links: [],
  },
];

export const TECH: TechGroup[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "Go", "HTML5", "CSS3"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Responsive and RTL UI", "REST and WebSocket integration"] },
  {
    group: "Backend",
    items: ["Node.js", "Express", "Gin", "Fiber", "REST APIs", "WebSockets", "Webhooks", "JWT / OAuth", "Event-driven architecture", "Goroutines and channels"],
  },
  { group: "Data and messaging", items: ["MongoDB", "PostgreSQL", "Redis (Streams, Pub/Sub, caching, distributed locking)"] },
  { group: "DevOps and monitoring", items: ["Docker", "Docker Compose", "Prometheus", "Grafana", "Git", "GitHub"] },
  { group: "Integrations", items: ["LLM integration", "WhatsApp Business API", "Discord API (Discord.js, DiscordGo, Eris)"] },
];

/** Static (non-project) apps shown on the desktop, in display order. */
export const STATIC_APPS: Record<StaticAppId, AppMeta> = {
  about: { title: "about-me.txt", icon: "doc", width: 620, height: 560 },
  experience: { title: "experience.log", icon: "log", width: 680, height: 600, flush: true },
  tech: { title: "tech-stack.sys", icon: "sys", width: 700, height: 560 },
  projects: { title: "C:/Projects", icon: "folder", width: 700, height: 520, flush: true },
  contact: { title: "contact.sh", icon: "term", width: 640, height: 440, flush: true },
  snake: { title: "snake.exe", icon: "game", width: 400, height: 540, flush: true },
  batmobile: { title: "batmobile.exe", icon: "bat", width: 860, height: 560, flush: true },
  cursed: { title: "DO_NOT_OPEN.txt", icon: "skull", width: 460, height: 380, flush: true },
  cv: { title: "Ammar_Altanany_CV.pdf", icon: "pdf", width: 760, height: 620, flush: true },
};

export const DESKTOP_ORDER: StaticAppId[] = ["about", "experience", "tech", "projects", "contact", "snake", "batmobile", "cv"];

export function findProject(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
