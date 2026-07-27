import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1];

// Line-by-line masked reveal. Pass an array of strings (lines).
export const MaskText = ({ lines, className = "", delay = 0, as = "div", stagger = 0.08 }) => {
  const Tag = motion[as] || motion.div;
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} style={{ display: "block", overflow: "hidden" }}>
          <motion.span
            style={{ display: "block" }}
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

// Scroll-triggered reveal (fade + translateY).
export const Reveal = ({ children, className = "", delay = 0, y = 28, once = true }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once, amount: 0.05 }}
    transition={{ duration: 0.8, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

// Masked reveal triggered on scroll (for section headings).
// The in-view observer must watch the OUTER (unclipped) wrapper: the inner span
// starts translated outside the overflow-hidden clip, so observing it directly
// reports "not intersecting" forever and the heading never reveals.
export const MaskReveal = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <span ref={ref} style={{ display: "block", overflow: "hidden" }}>
      <motion.span
        style={{ display: "block" }}
        className={className}
        initial={{ y: "110%" }}
        animate={inView ? { y: "0%" } : { y: "110%" }}
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
};