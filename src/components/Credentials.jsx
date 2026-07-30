import { SealCheck, Trophy, GraduationCap } from "@phosphor-icons/react";
import { Reveal, MaskReveal } from "./Reveal";
import { CERTIFICATIONS, ACHIEVEMENTS, EDUCATION } from "../data/portfolio";

export const Credentials = () => (
  <section id="credentials" className="relative py-14 lg:py-20 border-b border-white/10">
    <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-xs tracking-[0.25em] text-signal uppercase">// Credentials</span>
        <span className="h-px flex-1 bg-white/15" />
        <span className="font-mono text-xs tracking-[0.25em] text-white/40 uppercase">05</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/12 border border-white/12">
        {/* Achievements */}
        <Reveal className="bg-obsidian p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-8">
            <Trophy size={20} weight="duotone" className="text-signal" />
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">Achievements</h3>
          </div>
          <div className="space-y-8">
            {ACHIEVEMENTS.map((a) => (
              <div key={a.v}>
                <div className="font-display text-5xl text-accent2 tracking-tight mb-2">{a.k}</div>
                <div className="font-body text-white/85 leading-snug">{a.v}</div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-white/40 mt-1">{a.sub}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Certifications */}
        <Reveal delay={0.05} className="bg-obsidian p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-8">
            <SealCheck size={20} weight="duotone" className="text-signal" />
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">Certifications</h3>
          </div>
          <ul className="space-y-4">
            {CERTIFICATIONS.map((c, i) => (
              <li key={c.label} className="flex gap-3 font-body text-white/70 leading-snug border-b border-white/8 pb-4 last:border-0">
                <span className="font-mono text-xs text-signal/70 mt-1">{String(i + 1).padStart(2, "0")}</span>
                <a href={c.href} target="_blank" rel="noreferrer" className="hover:text-signal transition-colors">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Education */}
        <Reveal delay={0.1} className="bg-obsidian p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap size={20} weight="duotone" className="text-signal" />
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">Education</h3>
          </div>
          <div className="space-y-8">
            {EDUCATION.map((e) => (
              <div key={e.school}>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-[11px] text-white/40">{e.period}</span>
                  <span className="font-mono text-xs text-accent2">{e.score}</span>
                </div>
                <h4 className="font-display text-xl tracking-tight leading-tight">{e.school}</h4>
                <p className="font-body text-sm text-white/55 mt-1">{e.detail}</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/35 mt-1">{e.place}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);