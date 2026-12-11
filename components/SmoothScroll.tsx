"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { motion, useScroll, useSpring } from "motion/react";
import { sectionNav } from "@/data/portfolio";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/** 2px amber reading-progress bar pinned to the very top of the viewport. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[9998] h-0.5 origin-left bg-gradient-to-r from-[#D97706] to-[#F59E0B]"
    />
  );
}

type ActiveSection = (typeof sectionNav)[number];

/** Floating desktop pill that names the section currently crossing mid-viewport. */
function SectionIndicator() {
  const [active, setActive] = useState<ActiveSection | null>(null);
  const [sheetVisible, setSheetVisible] = useState(false);

  useEffect(() => {
    const targets = sectionNav
      .map((section) => ({ section, element: document.getElementById(section.id) }))
      .filter((entry): entry is { section: ActiveSection; element: HTMLElement } =>
        Boolean(entry.element),
      );

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const match = targets.find((target) => target.element === entry.target);
          if (match) setActive(match.section);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((target) => sectionObserver.observe(target.element));

    /* Hide the pill while the hero still owns the screen. The hero itself is
       sticky, so watch the cream sheet instead: it counts as visible only once
       its top edge rises into the upper half of the viewport (`0px 0px -50% 0px`). */
    const sheet = document.querySelector("main > div");
    const sheetObserver = new IntersectionObserver(
      ([entry]) => setSheetVisible(entry.isIntersecting),
      { rootMargin: "0px 0px -50% 0px" },
    );
    if (sheet) sheetObserver.observe(sheet);

    return () => {
      sectionObserver.disconnect();
      sheetObserver.disconnect();
    };
  }, []);

  const visible = Boolean(active) && sheetVisible;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-5 right-5 z-40 hidden xl:flex"
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 8 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center rounded-full border border-white/10 bg-ink/90 px-4 py-2 shadow-lg backdrop-blur"
      >
        {active ? (
          <span className="label-mono flex items-center text-[10px] text-bone">
            <span className="text-accent-hi">{active.index}</span>
            <span className="mx-1.5 text-bone/40">/</span>
            {active.label}
          </span>
        ) : null}
      </motion.div>
    </div>
  );
}

/**
 * Buttery inertia scrolling (Lenis) plus the global scroll chrome.
 * Lenis is only created when the visitor has not asked for reduced motion —
 * otherwise the browser scrolls natively. Anchor links (`#work`, `#about`, …)
 * are handed to Lenis so they glide instead of jumping.
 */
export default function SmoothScroll() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      anchors: { offset: 0, duration: 1.1 },
    });
    const root = document.documentElement;
    root.classList.add("has-lenis");

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      root.classList.remove("has-lenis");
    };
  }, [reduced]);

  return (
    <>
      <ScrollProgress />
      <SectionIndicator />
    </>
  );
}
