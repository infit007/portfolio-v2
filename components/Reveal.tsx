"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Crisp card entrance: subtle scale + slide (staggered card grids). */
  card?: boolean;
};

/**
 * Smooth editorial scroll-up reveal: sections rise 32px into view over 0.6s.
 * With `card`, cards instead enter with a crisp `scale: 0.98` + `y: 28px`
 * (pair with `delay: index * 0.08` for staggered grids).
 * Respects `prefers-reduced-motion` by rendering static content when the
 * user asked for less motion.
 */
export default function Reveal({ children, className, delay = 0, card = false }: RevealProps) {
  const reduceMotion = usePrefersReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={card ? { opacity: 0, y: 28, scale: 0.98 } : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
