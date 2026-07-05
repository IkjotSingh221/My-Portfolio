import { resume } from "@/data/resume";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

// Bold known metrics inside muted bullet text so key numbers pop without
// resorting to heavy accent color everywhere. No /g flag: split() matches all
// occurrences regardless, and a global regex would make test() stateful.
const METRIC_PATTERN =
  /(\d+%|\d+-agent|\d+ agents|~\d+%|~\d+ minutes|\d+ tools|\d+ API integrations)/;

function BulletText({ text }: { text: string }) {
  const parts = text.split(METRIC_PATTERN);
  return (
    <>
      {parts.map((part, i) =>
        METRIC_PATTERN.test(part) ? (
          <span key={i} className="font-medium text-foreground">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function TimelineMarker() {
  // The parent container carries the left padding (pl-8 / md:pl-10), so the
  // dot must be pulled back that far — plus half its own 12px width — to sit
  // centered on the border-l line rather than up against the heading text.
  return (
    <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background md:-left-[46px]" />
  );
}

export default function Experience() {
  const [shorthills, costacloud] = resume.experience;
  const edu = resume.education[0];

  return (
    <section id="experience" className="py-24">
      <SectionHeading number="01" title="Experience" />

      <div className="relative border-l border-border pl-8 md:pl-10">
        {/* Shorthills AI — centerpiece */}
        <Reveal className="relative pb-16">
          <TimelineMarker />
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
            <h3 className="font-display text-2xl font-medium text-foreground md:text-3xl">
              {shorthills.role} · {shorthills.company}
            </h3>
            <span className="font-mono text-xs text-muted">
              {shorthills.startDate} — {shorthills.endDate}
            </span>
          </div>
          <p className="mt-1 font-mono text-xs text-muted">
            {shorthills.location}
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {shorthills.projects?.map((project, i) => (
              <Reveal
                key={project.name}
                index={i + 1}
                className="rounded-lg border border-border bg-surface p-6"
              >
                <h4 className="font-display text-lg font-medium text-foreground">
                  {project.name}
                </h4>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-muted">
                  {project.stack.join(" · ")}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                  {project.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-dim" />
                      <span>
                        <BulletText text={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Costacloud — simpler entry */}
        <Reveal className="relative pb-16">
          <TimelineMarker />
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
            <h3 className="font-display text-xl font-medium text-foreground">
              {costacloud.role} · {costacloud.company}
            </h3>
            <span className="font-mono text-xs text-muted">
              {costacloud.startDate} — {costacloud.endDate}
            </span>
          </div>
          <p className="mt-1 font-mono text-xs text-muted">
            {costacloud.location}
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
            {costacloud.bullets?.map((bullet, bi) => (
              <li key={bi} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-dim" />
                <span>
                  <BulletText text={bullet} />
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Education — compact final entry */}
        <Reveal className="relative">
          <TimelineMarker />
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
            <h3 className="font-display text-lg font-medium text-foreground">
              {edu.degree} · {edu.institution}
            </h3>
            <span className="font-mono text-xs text-muted">
              {edu.startYear} — {edu.endYear}
            </span>
          </div>
          <p className="mt-1 font-mono text-xs text-muted">
            {edu.location} · CGPA {edu.cgpa}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
