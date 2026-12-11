"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Reveal from "./Reveal";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  note?: string;
  /** Optional right-aligned action (e.g. the GitHub profile link) beside the title. */
  action?: React.ReactNode;
};

/** Editorial section header: mono index + label, big title, optional right note/action. */
export default function SectionHeading({ index, label, title, note, action }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [18, -10]);

  return (
    <Reveal className="border-t border-line pt-6 sm:pt-8">
      <div ref={ref}>
        {/* Eyebrow stays put while the display title drifts a little slower. */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className="label-mono text-ink/45">
            <span className="text-accent">{index}</span>
            <span className="mx-2">/</span>
            <span>{label}</span>
          </p>
          {note ? <p className="label-mono text-ink/40">{note}</p> : null}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          {reduceMotion ? (
            <h2 className="max-w-4xl text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              {title}
            </h2>
          ) : (
            <motion.h2
              style={{ y: titleY }}
              className="max-w-4xl text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl"
            >
              {title}
            </motion.h2>
          )}
          {action}
        </div>
      </div>
    </Reveal>
  );
}
