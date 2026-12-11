"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type TimelineSpineProps = {
  children: ReactNode;
  /** Extra classes for the wrapper (spacing, etc.). */
  className?: string;
};

/**
 * Career-timeline wrapper: a crisp 2px vertical track in the left gutter
 * whose amber fill draws itself downward in real time as the reader scrolls
 * through the cards (`useScroll` + `scaleY`). Static under reduced motion.
 */
export default function TimelineSpine({ children, className }: TimelineSpineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 65%"],
  });
  const draw = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className={className}>
      <span
        aria-hidden="true"
        className="absolute -left-3 top-3 bottom-3 w-0.5 rounded-full bg-line sm:-left-4"
      >
        {reduceMotion ? (
          <span className="absolute inset-0 block origin-top rounded-full bg-accent" />
        ) : (
          <motion.span
            style={{ scaleY: draw }}
            className="absolute inset-0 block origin-top rounded-full bg-accent"
          />
        )}
      </span>
      {children}
    </div>
  );
}
