import Reveal from "@/components/Reveal";

interface SectionHeadingProps {
  number: string;
  title: string;
  id?: string;
}

export default function SectionHeading({ number, title, id }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-4">
        <span className="font-mono text-sm text-muted">
          {number} — {title}
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <h2
        id={id}
        className="mt-4 font-display text-4xl font-medium tracking-tight text-foreground md:text-5xl"
      >
        {title}
      </h2>
    </Reveal>
  );
}
