import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { MaskText } from "./Reveal";
import { PROFILE } from "../data/portfolio";

// Rotating wireframe torus-like geometry (pure SVG) for the subtle 3D/parallax moment.
const Wireframe = () => (
  <motion.svg
    viewBox="0 0 400 400"
    className="w-full h-full"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.4, delay: 0.6, ease: [0.76, 0, 0.24, 1] }}
  >
    <motion.g
      style={{ transformOrigin: "200px 200px" }}
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      stroke="rgba(255,255,255,0.25)"
      fill="none"
    >
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const rx = 150;
        const ry = 55;
        return (
          <ellipse
            key={i}
            cx="200"
            cy="200"
            rx={rx}
            ry={ry}
            transform={`rotate(${(i / 24) * 180} 200 200)`}
            strokeWidth="0.6"
          />
        );
      })}
      <circle cx="200" cy="200" r="150" stroke="rgba(0,255,204,0.35)" strokeWidth="0.8" />
    </motion.g>
  </motion.svg>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yGeo = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-screen w-full overflow-hidden">
      {/* floating geometry */}
      <motion.div
        style={{ y: yGeo }}
        className="pointer-events-none absolute right-[-8%] top-[14%] w-[70vw] max-w-[720px] opacity-70 md:right-[2%] md:w-[42vw]"
      >
        <Wireframe />
      </motion.div>

      <motion.div
        style={{ y: yText, opacity }}
        className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 min-h-screen flex flex-col justify-center pt-24 pb-24"
      >
        <MaskText
          as="p"
          lines={["AI ENGINEER · ML ENGINEER · DATA SCIENTIST"]}
          className="font-mono text-xs sm:text-sm tracking-[0.25em] text-signal mb-6"
          delay={0.2}
        />

        <MaskText
          lines={["IKJOT", "SINGH"]}
          className="font-display font-semibold leading-[0.86] tracking-tight text-[min(22vw,22vh)] sm:text-[min(18vw,24vh)] lg:text-[min(15vw,26vh)]"
          delay={0.35}
          stagger={0.12}
        />

        <div className="mt-10 max-w-xl">
          <MaskText
            as="p"
            lines={["I build systems that reason in steps —", "orchestrating LLMs, RAG and tools into", "production software that thinks."]}
            className="font-body text-base lg:text-lg text-white/70 leading-relaxed"
            delay={0.7}
            stagger={0.06}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            data-testid="hero-view-work"
            className="group inline-flex items-center gap-2 bg-white text-obsidian px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] hover:bg-signal transition-colors duration-200"
          >
            View Work
            <ArrowUpRight size={16} weight="bold" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#contact"
            data-testid="hero-contact"
            className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] hover:bg-white/5 transition-colors duration-200"
          >
            Get in touch
          </a>
        </motion.div>
      </motion.div>

      {/* bottom metadata row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-6 left-5 right-5 sm:left-8 sm:right-8 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/40"
      >
        <span className="hidden sm:block">{PROFILE.location}</span>
        <span className="flex flex-col items-center gap-2 mx-auto sm:mx-0">
          <span>Scroll</span>
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ArrowDown size={14} />
          </motion.span>
        </span>
        <span className="hidden sm:block">[ Open to AI · ML · DS roles ]</span>
      </motion.div>
    </section>
  );
};