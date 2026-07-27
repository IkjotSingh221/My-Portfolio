import { Reveal, MaskReveal } from "./Reveal";
import { SKILLS } from "../data/portfolio";

export const Skills = () => (
  <section id="skills" className="relative py-14 lg:py-20 border-b border-white/10">
    <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-xs tracking-[0.25em] text-signal uppercase">// Stack</span>
        <span className="h-px flex-1 bg-white/15" />
        <span className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase">04</span>
      </div>

      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-12 max-w-3xl leading-[0.95]">
        <MaskReveal>Toolkit &</MaskReveal>
        <MaskReveal delay={0.08}>
          <span className="text-accent2">capabilities.</span>
        </MaskReveal>
      </h2>

      <div className="border-t border-white/12">
        {SKILLS.map((row, i) => (
          <Reveal
            key={row.cat}
            delay={i * 0.04}
            className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-b border-white/12 py-6 hover:bg-white/[0.02] transition-colors duration-300"
          >
            <div className="md:col-span-3 flex items-baseline gap-3">
              <span className="font-mono text-xs text-signal tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-mono text-sm uppercase tracking-[0.15em] text-white/80">{row.cat}</h3>
            </div>
            <div className="md:col-span-9 flex flex-wrap gap-x-6 gap-y-2">
              {row.items.map((s) => (
                <span
                  key={s}
                  className="font-body text-lg sm:text-xl text-white/50 group-hover:text-white transition-colors duration-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);