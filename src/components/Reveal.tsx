"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay index — multiplied by a small base delay. */
  index?: number;
  /** Override the y-axis rise distance in px. */
  y?: number;
  as?: "div" | "li";
}

export default function Reveal({
  children,
  className,
  index = 0,
  y = 16,
  as = "div",
}: RevealProps) {
  const Component = motion[as];
  const reduceMotion = useReducedMotion();

  return (
    <Component
      className={className}
      initial={reduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
        delay: reduceMotion ? 0 : index * 0.08,
      }}
    >
      {children}
    </Component>
  );
}
