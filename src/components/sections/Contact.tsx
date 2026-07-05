import { resume } from "@/data/resume";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Contact() {
  const { links } = resume;

  return (
    <section id="contact" className="py-32 md:py-40">
      <SectionHeading number="05" title="Contact" />

      <Reveal className="max-w-3xl">
        <h3 className="font-display text-3xl font-medium tracking-tight text-foreground md:text-5xl">
          Let&rsquo;s build something intelligent.
        </h3>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          Open to AI/ML engineering roles, collaborations, and interesting
          agentic-systems problems.
        </p>
      </Reveal>

      <Reveal index={1} className="mt-12 md:mt-16">
        <a
          href={links.email}
          style={{ fontSize: "clamp(1.5rem, 6vw + 0.5rem, 3.75rem)" }}
          className="inline-block break-all font-display font-medium leading-tight text-foreground underline decoration-border decoration-2 underline-offset-8 transition-colors hover:text-accent hover:decoration-accent"
        >
          {resume.email}
        </a>
      </Reveal>

      <Reveal
        index={2}
        className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-sm text-muted md:mt-20"
      >
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent"
        >
          GitHub
        </a>
        <a
          href={links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent"
        >
          LinkedIn
        </a>
        <a
          href={links.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent"
        >
          Résumé
        </a>
        {links.leetcode && (
          <a
            href={links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            LeetCode
          </a>
        )}
        {links.kaggle && (
          <a
            href={links.kaggle}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            Kaggle
          </a>
        )}
      </Reveal>
    </section>
  );
}
