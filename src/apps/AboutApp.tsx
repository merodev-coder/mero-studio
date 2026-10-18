import { PROFILE, SUMMARY } from "../data";
import { useWindowManager } from "../state/WindowManagerContext";
import { useTheme } from "../state/ThemeContext";

export default function AboutApp() {
  const { openWindow } = useWindowManager();
  const { isHalloween } = useTheme();

  return (
    <div>
      <h1 className="font-headline mb-1 text-[36px] leading-tight text-accent text-glow">
        Hi, I&apos;m Ammar{isHalloween ? <>… <span className="animate-flicker">👻</span></> : "."}
      </h1>
      <p className="mb-3 font-mono text-[13px] text-muted">
        {PROFILE.role} · {PROFILE.stackLine}
      </p>
      <p className="mb-3 max-w-[68ch] text-[16.5px] leading-relaxed">{SUMMARY}</p>
      <p className="mb-3 max-w-[68ch] leading-relaxed">
        My work spans Discord platforms at scale, offline-first web apps, e-commerce storefronts, and Go services that process
        background jobs and events under load. Open the Projects folder to see them.
      </p>

      <div className="my-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <Fact big="5+ years" small="Across Probot, Loolify and freelance" />
        <Fact big="10M+ servers" small="Probot, 3 years owning its database and APIs" />
        <Fact big="34 days" small="To build and ship Rookn solo" />
        <Fact big="HITU" small="BSc Computer Science, expected 2028" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => openWindow("projects")}
          className="rounded-[7px] border border-accent bg-accent px-3.5 py-2 text-[13.5px] font-medium text-accentink hover:bg-link"
        >
          Browse projects
        </button>
        <a href={PROFILE.cv} download className="rounded-[7px] border border-edge px-3.5 py-2 text-[13.5px] font-medium hover:border-accent hover:bg-tint/10">
          Download CV
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noopener" className="rounded-[7px] border border-edge px-3.5 py-2 text-[13.5px] font-medium hover:border-accent hover:bg-tint/10">
          LinkedIn
        </a>
        <a href={PROFILE.github} target="_blank" rel="noopener" className="rounded-[7px] border border-edge px-3.5 py-2 text-[13.5px] font-medium hover:border-accent hover:bg-tint/10">
          GitHub
        </a>
        <a href={`mailto:${PROFILE.email}`} className="rounded-[7px] border border-edge px-3.5 py-2 text-[13.5px] font-medium hover:border-accent hover:bg-tint/10">
          Email me
        </a>
      </div>
    </div>
  );
}

function Fact({ big, small }: { big: string; small: string }) {
  return (
    <div className="rounded-lg border border-edge bg-tint/[0.06] px-3 py-2.5">
      <b className="block text-[15px]">{big}</b>
      <small className="text-xs text-muted">{small}</small>
    </div>
  );
}
