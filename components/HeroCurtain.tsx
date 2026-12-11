"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { useScroll, useTransform } from "motion/react";
import Hero from "./Hero";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(onChange: () => void) {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Curtain overlap: on desktop the hero pins at the top while the cream sheet
 * below glides up over it, receding the hero (`scale`, `opacity`, `y`).
 * Progress is measured on the sheet (not the sticky hero, which would never
 * move) from "sheet top at viewport bottom" to "sheet top at viewport top".
 */
export default function HeroCurtain({ children }: { children: ReactNode }) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sheetRef,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );
  const reduceMotion = usePrefersReducedMotion();

  const recede = isDesktop && !reduceMotion ? { scale, opacity, y } : undefined;

  return (
    <main id="top">
      <Hero recede={recede} />
      <div ref={sheetRef} className="relative z-10 bg-cream lg:rounded-t-[2rem]">
        {children}
      </div>
    </main>
  );
}
