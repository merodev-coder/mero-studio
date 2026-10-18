import { EDUCATION, EXPERIENCE, LANGUAGES } from "../data";
import { useTheme } from "../state/ThemeContext";

const bullet = "relative pl-[22px] before:absolute before:left-1 before:text-ok before:content-['+']";

export default function ExperienceApp() {
  const { isHalloween } = useTheme();
  return (
    <div className="min-h-full bg-pane px-6 py-5 font-mono text-[13px] leading-7 text-ink2">
      <div className="text-muted"># work history · newest first{isHalloween ? " · ☠ dig deeper at your own risk" : ""}</div>

      {EXPERIENCE.map((job) => (
        <section key={`${job.company}-${job.period}`}>
          <hr className="my-5 border-t border-dashed border-edge" />
          <h3 className="text-base font-semibold">{job.title}</h3>
          <div>
            <span className="text-accent">{job.company}</span>
            {job.note ? ` · ${job.note}` : ""} · <span className="text-ok">{job.period}</span>
          </div>
          <ul className="my-2.5 list-none space-y-2 pl-0">
            {job.points.map((line) => (
              <li key={line} className={bullet}>
                {line}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <hr className="my-5 border-t border-dashed border-edge" />
      <div className="text-muted"># education</div>
      <h3 className="text-base font-semibold">{EDUCATION.degree}</h3>
      <div>
        <span className="text-accent">{EDUCATION.school}</span> · <span className="text-ok">{EDUCATION.period}</span>
      </div>
      <div className="text-muted">{EDUCATION.note}</div>

      <hr className="my-5 border-t border-dashed border-edge" />
      <div className="text-muted"># languages</div>
      <div>
        {LANGUAGES.map((l, i) => (
          <span key={l.name}>
            {i > 0 && " · "}
            <span className="text-accent">{l.name}</span> ({l.level})
          </span>
        ))}
      </div>
    </div>
  );
}
