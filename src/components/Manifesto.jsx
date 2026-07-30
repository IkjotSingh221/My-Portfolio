import { Reveal, MaskReveal } from "./Reveal";
import { MANIFESTO } from "../data/portfolio";

export const Manifesto = () => (
  <section id="manifesto" className="relative py-14 lg:py-20 border-b border-white/10">
    <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-xs tracking-[0.25em] text-signal uppercase">// Ethos</span>
        <span className="h-px flex-1 bg-white/15" />
        <span className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase">01</span>
      </div>

      <div className="max-w-4xl mb-12">
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[0.95]">
          <MaskReveal>How I think about</MaskReveal>
          <MaskReveal delay={0.08}>
            building <span className="text-signal">intelligent systems.</span>
          </MaskReveal>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/12">
        {MANIFESTO.map((m, i) => (
          <Reveal
            key={m.n}
            delay={i * 0.05}
            className="group relative border-b border-r border-white/12 p-8 lg:p-12 hover:bg-white/[0.02] transition-colors duration-300"
          >
            <div className="flex items-start gap-6">
              <span className="font-mono text-signal text-sm mt-2 tabular-nums">{m.n}</span>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl tracking-tight mb-4">{m.title}</h3>
                <p className="font-body text-white/60 leading-relaxed text-base lg:text-lg">{m.body}</p>
              </div>
            </div>
            <span className="absolute top-0 left-0 h-0.5 w-0 bg-signal group-hover:w-full transition-all duration-500" />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);