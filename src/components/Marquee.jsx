// Slow editorial outline marquee.
const WORDS = [
  "AGENTIC AI",
  "RAG",
  "LLM FINE-TUNING",
  "TEXT-TO-SQL",
  "COMPUTER VISION",
  "DEEP LEARNING",
  "DATA SCIENCE",
  "VECTOR SEARCH",
];

export const Marquee = () => {
  const loop = [...WORDS, ...WORDS];
  return (
    <section className="border-y border-white/10 py-8 overflow-hidden" data-testid="marquee">
      <div className="marquee-track">
        {loop.map((w, i) => (
          <span
            key={i}
            className="font-display text-outline text-6xl sm:text-7xl lg:text-8xl font-semibold tracking-tight mx-6 select-none"
          >
            {w} <span className="text-signal" style={{ WebkitTextStroke: "0" }}>*</span>
          </span>
        ))}
      </div>
    </section>
  );
};