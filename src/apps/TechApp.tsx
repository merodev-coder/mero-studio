import { TECH } from "../data";

export default function TechApp() {
  return (
    <div>
      <h1 className="mb-1.5 text-[26px] font-semibold leading-tight tracking-tight">Tech stack</h1>
      <p className="mb-5 max-w-[68ch] leading-relaxed text-muted">
        The languages, frameworks and tools I use day to day, grouped by where they sit in a project.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {TECH.map((g) => (
          <section key={g.group} className="rounded-lg border border-edge bg-tint/[0.06] p-3.5">
            <h2 className="mb-2.5 text-sm font-semibold">{g.group}</h2>
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {g.items.map((item) => (
                <li key={item} className="rounded-full border border-edge bg-tint/[0.06] px-2.5 py-1 font-mono text-xs">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
