import type {
  Profile,
  Project,
  TechGroup,
  StaticAppId,
  AppMeta,
  ExperienceItem,
} from "./types";

export const PROFILE: Profile = {
  name: "Ammar Altanany",
  role: "Full-stack software engineer",
  stackLine: "TypeScript, Node.js, Next.js, MongoDB",
  city: "Cairo, Egypt (open to remote)",
  site: "https://mero-studio.vercel.app",
  email: "merodev2099@gmail.com",
  phone: "+20 101 704 4628",
  github: "https://github.com/merodev2099-tech",
  linkedin: "https://www.linkedin.com/in/ammar-altanany-8642a9309/",
  cv: "/assets/Ammar_Altanany_CV.pdf",
};

export const SUMMARY =
  "I’m a full-stack engineer based in Cairo with 2+ years of experience. I spent a year building backend APIs and designing databases at ProBot. Today I run my own freelance studio.";

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: "Founder & Full-Stack Developer",
    company: "Independent studio",
    period: "6 months",
    points: [
      "Run my own freelance development business, delivering React and Node.js projects from requirements through deployment.",
    ],
  },
  {
    title: "Backend Developer",
    company: "ProBot",
    period: "1 year",
    points: [
      "Designed the database schema for the Discord bot.",
      "Built Node.js APIs for the bot and dashboard using Eris to integrate with Discord.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Freelance",
    period: "8 months",
    points: [
      "Built a Discord ticketing bot with private channels, transcripts and persistent logs.",
      "Delivered React applications with Express APIs, authentication and MongoDB.",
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
    id: "resolve",
    name: "Resolve",
    file: "Resolve.proj",
    kind: "Open-source customization",
    status: "repo",
    summary:
      "Self-hosted support desk with email ticketing, automations and a customer portal.",
    points: [
      "I maintain this customization of Open HelpDesk. See CUSTOMIZATION.md in the repository for credits and changes.",
    ],
    stack: ["REST API", "MCP"],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/merodev2099-tech/Resolve",
        hot: true,
      },
    ],
  },
  {
    id: "watchtower",
    name: "Watchtower",
    file: "Watchtower.proj",
    kind: "Open-source customization",
    status: "repo",
    summary:
      "Self-hosted service monitoring with HTTP checks and incident tracking.",
    points: [
      "I maintain this customization of Uptime. See CUSTOMIZATION.md in the repository for credits and changes.",
    ],
    stack: ["Node.js", "Express", "SQLite"],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/merodev2099-tech/Watchtower",
        hot: true,
      },
    ],
  },
  {
    id: "sentinel",
    name: "Sentinel",
    file: "Sentinel.proj",
    kind: "Open-source customization",
    status: "repo",
    summary:
      "Security dashboard for simulated events, threat detection and incident case management.",
    points: [
      "I maintain this customization of SIEM Dashboard. See CUSTOMIZATION.md in the repository for credits and changes.",
    ],
    stack: ["React", "Node.js"],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/merodev2099-tech/Sentinel",
        hot: true,
      },
    ],
  },
  {
    id: "pulse",
    name: "Pulse",
    file: "Pulse.proj",
    kind: "Open-source customization",
    status: "repo",
    summary: "TypeScript-configured uptime checks and public status pages.",
    points: [
      "I maintain this customization of Pongo. See CUSTOMIZATION.md in the repository for credits and changes.",
    ],
    stack: ["TypeScript", "Next.js", "React"],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/merodev2099-tech/pulse",
        hot: true,
      },
    ],
  },
  {
    id: "aegis",
    name: "Aegis",
    file: "Aegis.proj",
    kind: "Open-source customization",
    status: "repo",
    summary:
      "Searchable simulated logs, detection rules and alerts for security training.",
    points: [
      "I maintain this customization of SIEM Security Dashboard. See CUSTOMIZATION.md in the repository for credits and changes.",
    ],
    stack: ["SIEM", "Log analysis"],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/merodev2099-tech/aegis",
        hot: true,
      },
    ],
  },
  {
    id: "rookn",
    file: "Rookn.proj",
    name: "Rookn",
    kind: "Arabic-first web app",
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
    kind: "E-commerce · Electronics",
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
    links: [
      { label: "Visit live site", url: "https://kimostore.net/", hot: true },
    ],
  },
  {
    id: "probot",
    file: "Probot.proj",
    name: "Probot",
    kind: "Discord bot · 1 year",
    status: "private",
    summary: "Backend developer for ProBot.",
    points: EXPERIENCE[1].points,
    stack: ["Node.js", "Eris", "Database design"],
    links: [],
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
    links: [
      {
        label: "Visit live site",
        url: "https://www.luxorandaswan.com/",
        hot: true,
      },
    ],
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
    links: [
      { label: "Visit live site", url: "https://imeo-eg.net/", hot: true },
    ],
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
    links: [
      { label: "Visit live site", url: "https://webmalvin.com/", hot: true },
    ],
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
  {
    group: "Backend & data",
    items: [
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express",
      "REST APIs",
      "MongoDB",
    ],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  { group: "Beginner", items: ["Python", "Linux", "PostgreSQL"] },
];

export const STATIC_APPS: Record<StaticAppId, AppMeta> = {
  about: { title: "about-me.txt", icon: "doc", width: 620, height: 560 },
  experience: {
    title: "experience.log",
    icon: "log",
    width: 680,
    height: 600,
    flush: true,
  },
  tech: { title: "tech-stack.sys", icon: "sys", width: 700, height: 560 },
  projects: {
    title: "C:/Projects",
    icon: "folder",
    width: 700,
    height: 520,
    flush: true,
  },
  contact: {
    title: "contact.sh",
    icon: "term",
    width: 640,
    height: 440,
    flush: true,
  },
  snake: {
    title: "snake.exe",
    icon: "game",
    width: 400,
    height: 540,
    flush: true,
  },
  batmobile: {
    title: "batmobile.exe",
    icon: "bat",
    width: 860,
    height: 560,
    flush: true,
  },
  cv: {
    title: "Ammar_CV.pdf",
    icon: "pdf",
    width: 760,
    height: 620,
    flush: true,
  },
};

export const DESKTOP_ORDER: StaticAppId[] = [
  "about",
  "experience",
  "tech",
  "projects",
  "contact",
  "cv",
  "snake",
  "batmobile",
];

export function findProject(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
