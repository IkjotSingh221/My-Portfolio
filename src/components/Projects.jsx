import { ArrowUpRight } from "@phosphor-icons/react";
import { Reveal, MaskReveal } from "./Reveal";
import { PROJECTS } from "../data/portfolio";

// CSS-drawn, typographic project visual — a mono-font index numeral over a
// ruled grid, with an accent border block that lights up on hover.
const ProjectVisual = ({ p }) => (
  <div
    className="relative h-64 md:h-[420px] overflow-hidden border-b border-white/10 flex items-center justify-center transition-colors duration-500 group-hover:bg-white/[0.02]"
    style={{
      backgroundImage:
        "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 28px)",
    }}
  >
    <span className="font-display font-semibold text-white/[0.07] text-[8rem] sm:text-[11rem] lg:text-[13rem] leading-none tracking-tighter select-none transition-colors duration-500 group-hover:text-signal/10">
      {p.index.split("/")[1]}
    </span>
    <span className="absolute inset-6 border border-white/10 transition-colors duration-500 group-hover:border-signal/40" />
    <span className="absolute top-5 left-5 font-mono text-xs tracking-[0.2em] text-signal">{p.index}</span>
    <ArrowUpRight
      size={28}
      weight="bold"
      className="absolute top-5 right-5 text-white/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
    />
  </div>
);

const RealProject = ({ p }) => (
  <a
    href={p.href}
    target="_blank"
    rel="noopener noreferrer"
    data-testid={`project-${p.id}`}
    className="group relative block border border-white/12 overflow-hidden"
  >
    <ProjectVisual p={p} />
    <div className="p-6 lg:p-8">
      <h3 className="font-display text-2xl sm:text-3xl tracking-tight mb-3">{p.title}</h3>
      <p className="font-body text-white/60 leading-relaxed mb-6 max-w-xl">{p.blurb}</p>
      <div className="flex flex-wrap gap-6 mb-6">
        {p.metrics?.map((m) => (
          <div key={m.k}>
            <div className="font-display text-3xl text-accent2 tracking-tight">{m.v}</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mt-1">{m.k}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <span key={s} className="font-mono text-[10px] uppercase tracking-wider border border-white/15 px-2 py-1 text-white/55">
            {s}
          </span>
        ))}
      </div>
    </div>
  </a>
);

export const Projects = () => (
  <section id="projects" className="relative py-14 lg:py-20 border-b border-white/10">
    <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-xs tracking-[0.25em] text-signal uppercase">// Selected Work</span>
        <span className="h-px flex-1 bg-white/15" />
        <span className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase">03</span>
      </div>

      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-4 max-w-3xl leading-[0.95]">
        <MaskReveal>Projects &</MaskReveal>
        <MaskReveal delay={0.08}>
          <span className="text-signal">experiments.</span>
        </MaskReveal>
      </h2>
      <p className="font-mono text-xs text-white/40 mb-12 tracking-wide">
        [ {PROJECTS.length} build{PROJECTS.length === 1 ? "" : "s"}, shipped — full source on GitHub. ]
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-min">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <RealProject p={p} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);