import { resume } from "@/data/resume";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <SectionHeading number="02" title="Projects" />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resume.projects.map((project, i) => (
          <Reveal key={project.name} index={i} className="h-full">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-lg border border-border bg-surface p-6 transition-colors hover:border-accent-dim focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <h3 className="font-display text-xl font-medium text-foreground transition-colors group-hover:text-accent">
                {project.name}
              </h3>

              <ul className="mt-3 flex-1 space-y-2 text-sm leading-relaxed text-muted">
                {project.bullets.map((bullet, bi) => (
                  <li key={bi}>{bullet}</li>
                ))}
              </ul>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-wide text-muted">
                {project.stack.join(" · ")}
              </p>

              <span className="mt-4 font-mono text-xs text-accent">
                {project.urlIsFallback ? "GitHub profile ↗" : "Source ↗"}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
