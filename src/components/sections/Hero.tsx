import { resume } from "@/data/resume";
import Reveal from "@/components/Reveal";

const STATS = [
  { label: "7-agent GenAI system" },
  { label: "94% query accuracy" },
  { label: "3rd / 38,000+ hackathon" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-[85vh] flex-col justify-center py-24"
    >
      <Reveal>
        <p className="font-mono text-sm text-accent">
          {resume.title} @ {resume.company} — {resume.location}
        </p>
      </Reveal>

      <Reveal index={1}>
        <h1 className="mt-6 font-display text-[clamp(2.75rem,8vw,6rem)] font-medium leading-[1.05] tracking-tight text-foreground">
          {resume.name}
        </h1>
      </Reveal>

      <Reveal index={2}>
        <p className="mt-6 max-w-[65ch] text-lg text-muted md:text-xl">
          {resume.heroTagline}
        </p>
      </Reveal>

      <Reveal index={3}>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 font-mono text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            View my work
          </a>
          <a
            href={resume.links.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-6 py-3 font-mono text-sm text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Résumé
          </a>

          <div className="flex items-center gap-5 pl-2 font-mono text-sm text-muted">
            <a
              href={resume.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              GitHub ↗
            </a>
            <a
              href={resume.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal index={4}>
        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 font-mono text-xs text-muted">
          {STATS.map((stat) => (
            <span key={stat.label}>{stat.label}</span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
