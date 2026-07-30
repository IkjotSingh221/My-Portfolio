import { Reveal, MaskReveal } from "./Reveal";
import { EXPERIENCE } from "../data/portfolio";

export const Experience = () => (
  <section id="experience" className="relative py-14 lg:py-20 border-b border-white/10">
    <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-xs tracking-[0.25em] text-signal uppercase">// Work</span>
        <span className="h-px flex-1 bg-white/15" />
        <span className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase">02</span>
      </div>

      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-12 max-w-3xl leading-[0.95]">
        <MaskReveal>Experience</MaskReveal>
      </h2>

      <div className="border-l border-white/15 pl-6 sm:pl-12 space-y-24">
        {EXPERIENCE.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.05} className="relative">
            {/* node */}
            <span className="absolute -left-[31px] sm:-left-[55px] top-2">
              <span className={`block h-3 w-3 ${job.current ? "bg-signal" : "bg-white"} rotate-45`} />
            </span>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 mb-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45 mb-2">
                  {job.role} · {job.location}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight">
                  {job.company}
                </h3>
              </div>
              <span className="flex items-center gap-3 font-mono text-sm text-white/60">
                {job.current && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal border border-signal/40 px-2 py-1">
                    Active
                  </span>
                )}
                {job.period}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/12 border border-white/12">
              {job.projects.map((p) => (
                <div key={p.name} className="bg-obsidian p-6 lg:p-8">
                  <h4 className="font-display text-xl tracking-tight mb-4 flex items-start gap-2">
                    <span className="text-signal font-mono text-sm mt-1">▹</span>
                    {p.name}
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[10px] uppercase tracking-wider border border-white/15 px-2 py-1 text-white/60"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-3">
                    {p.points.map((pt, idx) => (
                      <li key={idx} className="font-body text-sm text-white/60 leading-relaxed flex gap-3">
                        <span className="text-signal/60 font-mono text-xs mt-1">{String(idx + 1).padStart(2, "0")}</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);