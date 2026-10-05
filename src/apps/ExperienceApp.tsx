export default function ExperienceApp() {
  return (
    <div className="min-h-full bg-[#0d0713] px-6 py-5 font-mono text-[13px] leading-7 text-[#f0dcc4]">
      <div className="text-[#a58bb4]"># work history · newest first · ☠ dig deeper at your own risk</div>
      <hr className="my-5 border-t border-dashed border-[#4d2b5e]" />

      <h3 className="text-base font-semibold text-white">Full-Stack Developer</h3>
      <div>
        <span className="text-accent">Probot (Discord bot)</span> · Remote · 1-year contract ·{" "}
        <span className="text-ok">Sep 2025 – Sep 2026</span>
      </div>
      <ul className="my-2.5 list-none space-y-2 pl-0">
        {[
          "Shipped features and fixes to a live, production Discord bot: commands, event handlers and backend services against the Discord API and persistent storage.",
          "Kept the bot maintainable and fast with clean-code practices and performance-minded design across the full stack.",
        ].map((line) => (
          <li key={line} className="relative pl-[22px] before:absolute before:left-1 before:text-ok before:content-['+']">
            {line}
          </li>
        ))}
      </ul>

      <hr className="my-5 border-t border-dashed border-[#4d2b5e]" />

      <h3 className="text-base font-semibold text-white">Full-Stack Developer</h3>
      <div>
        <span className="text-accent">Freelance</span> · Remote ·{" "}
        <span className="text-ok">2024 – present</span>
      </div>
      <ul className="my-2.5 list-none space-y-2 pl-0">
        {[
          "Built a fully custom multi-tenant WhatsApp AI agent (Node.js, WhatsApp Business API, LLM, MongoDB) that replies in real time using per-client business knowledge and managed prompt context.",
          "Delivered complete products end-to-end (React, Node.js/Express, Go) with secure authentication, REST and realtime APIs, MongoDB/PostgreSQL schemas, deployment and monitoring.",
          "Built concurrent Go backend services with goroutines and channels for high-throughput, low-latency task processing.",
          "Shipped a support-ticket bot (Node.js, Discord.js, MongoDB) with dynamic channel creation, transcript generation, secure permissions, and persistent logs and analytics.",
        ].map((line) => (
          <li key={line} className="relative pl-[22px] before:absolute before:left-1 before:text-ok before:content-['+']">
            {line}
          </li>
        ))}
      </ul>

      <hr className="my-5 border-t border-dashed border-[#4d2b5e]" />
      <div className="text-[#a58bb4]"># education</div>
      <h3 className="text-base font-semibold text-white">Bachelor's degree</h3>
      <div>
        <span className="text-accent">Helwan International Technological University (HITU)</span> ·{" "}
        <span className="text-ok">Present</span>
      </div>

      <hr className="my-5 border-t border-dashed border-[#4d2b5e]" />
      <div className="text-[#a58bb4]"># working style</div>
      <ul className="my-2.5 list-none space-y-2 pl-0">
        {[
          "Strong grasp of concurrent and asynchronous programming, event loops and server-side logic.",
          "Self-motivated, quick learner, strong at planning systems across the full stack.",
        ].map((line) => (
          <li key={line} className="relative pl-[22px] before:absolute before:left-1 before:text-ok before:content-['+']">
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}
