import { resume } from "@/data/resume";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24">
      <SectionHeading number="03" title="Achievements" />

      <div className="grid gap-6 md:grid-cols-2">
        {resume.achievements.map((achievement, i) => (
          <Reveal
            key={achievement.title}
            index={i}
            className="rounded-lg border border-border bg-surface p-8"
          >
            <h3 className="font-display text-2xl font-medium leading-snug text-foreground md:text-[1.75rem]">
              {achievement.title}
            </h3>
            {achievement.detail && (
              <p className="mt-3 font-mono text-sm text-accent">
                {achievement.detail}
              </p>
            )}
          </Reveal>
        ))}
      </div>

      <Reveal index={2} className="mt-12">
        <h3 className="font-mono text-xs uppercase tracking-wide text-muted">
          Certifications
        </h3>
        <ul className="mt-4 flex flex-col gap-2 border-t border-border pt-4 font-mono text-sm text-muted md:flex-row md:flex-wrap md:gap-x-10 md:gap-y-2">
          {resume.certifications.map((cert) => (
            <li key={cert} className="flex gap-2">
              <span className="text-accent-dim">·</span>
              <span>{cert}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
