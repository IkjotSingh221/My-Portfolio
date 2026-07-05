import { resume } from "@/data/resume";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <SectionHeading number="04" title="Skills" />

      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {resume.skills.map((group, i) => (
          <Reveal key={group.category} index={i}>
            <h3 className="font-mono text-xs uppercase tracking-wide text-accent">
              {group.category}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {group.items.join(" · ")}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
