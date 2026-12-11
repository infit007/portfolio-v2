"use client";

import Image from "next/image";
import { useEffect, useRef, type MouseEvent } from "react";
import { ArrowDownToLine, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { heroNav, heroVersion, ossCard, pillars, pitch, profile, proofCards } from "@/data/portfolio";

/** Cursor-follow spring shared by every parallax layer. */
const SPRING = { stiffness: 120, damping: 20 } as const;

/** Curtain recede values owned by `HeroCurtain` (scroll progress of the sheet). */
type HeroRecede = {
  scale: MotionValue<number>;
  opacity: MotionValue<number>;
  y: MotionValue<number>;
};

/**
 * Multi-layer 3D mouse parallax. Pointer position is normalised to
 * `-0.5 … 0.5`, so each layer's multiplier is `2 × maxOffset`.
 *  - layer 0 ambient glow  ±26px / ±18px  → ×52 / ×36
 *  - layer 1 display name  ±10px / ±6px   → ×20 / ×12
 *  - layer 2 portrait      ±24px / ±12px  → ×48 / ×24
 */
export default function Hero({ recede }: { recede?: HeroRecede }) {
  const reduceMotion = usePrefersReducedMotion();
  const finePointer = useRef(false);

  useEffect(() => {
    finePointer.current = window.matchMedia("(pointer: fine)").matches;
  }, []);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, SPRING);
  const smoothY = useSpring(pointerY, SPRING);

  const glowX = useTransform(smoothX, (v) => v * 52);
  const glowY = useTransform(smoothY, (v) => v * 36);
  const nameX = useTransform(smoothX, (v) => v * 20);
  const nameY = useTransform(smoothY, (v) => v * 12);
  const portraitX = useTransform(smoothX, (v) => v * 48);
  const portraitY = useTransform(smoothY, (v) => v * 24);

  /** Parallax (and its style transforms) stay off under reduced motion. */
  const enableParallax = !reduceMotion;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (reduceMotion || !finePointer.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.header
      style={recede}
      className="w-full px-3 py-3 sm:px-4 sm:py-4 lg:sticky lg:top-0 lg:z-0"
    >
      <div className="grid min-h-[calc(100svh-2rem)] grid-cols-1 gap-3.5 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_400px]">
        {/* ── Left hero card ─────────────────────────────────────────── */}
        <section
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="hero-gradient relative flex min-h-[560px] flex-col overflow-hidden rounded-3xl sm:min-h-[620px]"
        >
          {/* Layer 0 — ambient amber glow behind the portrait's left side */}
          <motion.div
            aria-hidden="true"
            style={enableParallax ? { x: glowX, y: glowY } : undefined}
            className="pointer-events-none absolute inset-0 z-0"
          >
            <div className="hero-glow absolute left-[40%] top-[54%] h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2" />
          </motion.div>

          {/* Faint architectural dot grid */}
          <div aria-hidden="true" className="hero-dots pointer-events-none absolute inset-0 z-[5]" />

          {/* Top-left identity */}
          <div className="relative z-30 flex items-center justify-between gap-4 p-4 sm:p-6">
            <a href="#top" className="flex items-center gap-3">
              <span className="relative block h-10 w-10 overflow-hidden rounded-full ring-2 ring-bone/60 sm:h-11 sm:w-11">
                <Image
                  src={profile.avatar}
                  alt={`${profile.name} avatar`}
                  width={864}
                  height={1152}
                  priority
                  className="absolute left-1/2 top-[-24%] h-[240%] w-auto max-w-none -translate-x-1/2"
                />
              </span>
              <span className="text-sm font-medium text-bone sm:text-base">{profile.name}</span>
            </a>
            <span className="label-mono shrink-0 text-bone/70">{profile.heroLocation}</span>
          </div>

          {/* Layer 1 — giant display name, z-10, behind the portrait */}
          <div className="relative flex flex-1 items-start justify-center px-4 pt-10 sm:pt-7">
            <motion.div
              style={enableParallax ? { x: nameX, y: nameY } : undefined}
              className="relative z-10 w-full"
            >
              <h1 className="select-none text-center font-display text-[21vw] uppercase leading-[0.82] tracking-[0.04em] text-bone lg:text-[14.5vw] xl:text-[13.5vw]">
                {profile.heroName}
              </h1>
            </motion.div>
          </div>

          {/* Layer 2 — foreground portrait, z-20, anchored past the bottom edge */}
          <motion.div
            style={enableParallax ? { x: portraitX, y: portraitY } : undefined}
            className="pointer-events-none absolute inset-0 z-20"
          >
            {/* Ambient idle float — the portrait breathes even with a still
                cursor (or on touch), rising 8px with a barely-there sway. */}
            <motion.div
              animate={
                reduceMotion ? undefined : { y: [0, -8, 0], rotate: [0, 0.5, 0, -0.5, 0] }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={profile.avatar}
                alt={`${profile.name}, ${profile.role}`}
                width={864}
                height={1152}
                priority
                className="absolute -bottom-4 left-1/2 h-[76%] w-auto max-w-[92%] -translate-x-1/2 scale-[1.04] object-contain object-bottom drop-shadow-2xl sm:-bottom-5 sm:h-[77%] lg:h-[80%]"
              />
            </motion.div>
          </motion.div>

          {/* Bottom scrim — keeps the role line & actions crisp over the jacket */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-40 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/55 to-transparent lg:h-32 lg:opacity-75"
          />

          {/* Bottom-left actions — z-30, above the art */}
          <div className="relative z-30 mt-auto flex flex-col gap-4 p-4 sm:p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-bone/80 sm:text-xs sm:tracking-[0.18em]">
              {profile.roleLine}
            </p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-xl bg-bone py-2 pl-5 pr-2 text-sm font-medium text-ink transition hover:bg-white"
              >
                View my work
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-ink transition-transform duration-200 group-hover:rotate-45">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
              <a
                href="#contact"
                className="text-sm font-medium text-bone underline decoration-bone/50 underline-offset-4 transition hover:decoration-bone"
              >
                Get in touch
              </a>
            </div>
          </div>
        </section>

        {/* ── Right bento sidebar ────────────────────────────────────── */}
        <aside className="flex flex-col gap-2.5 rounded-3xl border border-line bg-bento p-4">
          {/* Card 1 — numbered nav + version pill (single line on 360–430px) */}
          <nav
            aria-label="Primary"
            className="rounded-2xl border border-card-line bg-white px-3 py-3 sm:px-4"
          >
            <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 sm:gap-x-4">
              {heroNav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="label-mono inline-block whitespace-nowrap py-1 text-[10px] tracking-[0.06em] text-muted transition hover:text-accent-text sm:text-[11px] sm:tracking-[0.18em]"
                  >
                    <span className="text-accent">{link.index}</span>
                    <span className="mx-1">/</span>
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="ml-auto hidden min-[390px]:block">
                <span className="label-mono rounded-full border border-line bg-surface px-2.5 py-1 text-ink/45">
                  {heroVersion}
                </span>
              </li>
            </ul>
          </nav>

          {/* Card 2 — white pitch card with hand-drawn amber underline + spark */}
          <div className="relative rounded-2xl border border-card-line bg-white p-4 sm:p-5">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#D97706"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              className="absolute right-4 top-4 h-4 w-4"
            >
              <path d="M12 3.5v4.5" />
              <path d="M5.5 7.5 8.5 10" />
              <path d="M18.5 7.5 15.5 10" />
            </svg>

            <p className="pr-6 text-lg leading-snug tracking-tight text-ink sm:text-xl">
              {pitch.lead}
              <span className="relative inline-block text-accent-text">
                {pitch.highlight1}
                <svg
                  viewBox="0 0 120 8"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-2 w-full"
                >
                  <path
                    d="M2 5.5C24 2.4 46 2 68 3.6c17 1.2 32 2.3 50 0.6"
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              {pitch.mid}
              <span className="text-accent-text">{pitch.highlight2}</span>
              {pitch.tail}
            </p>
          </div>

          {/* Card 3 — two pillar cards */}
          <div className="grid grid-cols-2 gap-2.5">
            {pillars.map((pillar) => (
              <div key={pillar.index} className="rounded-2xl border border-card-line bg-white p-4">
                <p className="label-mono text-accent">{pillar.index}</p>
                <p className="mt-2 text-sm font-semibold tracking-tight text-ink">{pillar.title}</p>
                <p className="mt-1.5 text-[13px] leading-snug text-muted">{pillar.body}</p>
              </div>
            ))}
          </div>

          {/* Card 4 — Open Source card → #opensource */}
          <a
            href={ossCard.href}
            className="group rounded-2xl border border-card-line bg-white p-4 transition hover:border-ink/25"
          >
            <span className="flex items-center justify-between">
              <span className="label-mono text-ink/45">{ossCard.title}</span>
              <ArrowUpRight
                className="h-4 w-4 text-accent transition-transform duration-200 group-hover:rotate-45"
                aria-hidden="true"
              />
            </span>
            <ul className="mt-3 space-y-2">
              {ossCard.items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1"
                >
                  <span className="text-[13px] font-medium leading-snug text-ink">{item.name}</span>
                  <span className="shrink-0 font-mono text-[10.5px] text-ink/45">
                    {item.pr} ·{" "}
                    <span className={item.status === "Merged" ? "text-ink/60" : "text-accent-text"}>
                      {item.status}
                    </span>
                  </span>
                  {item.note ? (
                    <span className="w-full text-[11px] leading-snug text-muted">{item.note}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </a>

          {/* Card 5 — three proof cards */}
          <div className="grid grid-cols-3 gap-2.5">
            {proofCards.map((proof) => (
              <div key={proof.label} className="rounded-2xl border border-card-line bg-white p-3.5">
                <p className="font-mono text-xs font-medium leading-tight tracking-tight text-ink sm:text-sm">
                  {proof.value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase leading-snug tracking-[0.12em] text-ink/45">
                  {proof.label}
                </p>
              </div>
            ))}
          </div>

          {/* Card 6 — compact résumé card */}
          <div className="mt-auto rounded-2xl border border-card-line bg-white p-4">
            <div className="flex items-center gap-3">
              <span className="relative block h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-line">
                <Image
                  src={profile.avatar}
                  alt={`${profile.name} avatar`}
                  width={864}
                  height={1152}
                  className="absolute left-1/2 top-[-24%] h-[240%] w-auto max-w-none -translate-x-1/2"
                />
              </span>
              <p className="text-sm font-semibold leading-snug tracking-tight text-ink">
                {profile.resumeTitle}
              </p>
            </div>

            <a
              href={profile.resume}
              className="group mt-3.5 flex items-center justify-between rounded-xl bg-ink py-2 pl-4 pr-2 text-sm font-medium text-white transition hover:bg-accent-strong"
            >
              Download CV
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-ink transition-transform duration-200 group-hover:translate-y-0.5">
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-line pt-3.5">
              <p className="label-mono flex items-center gap-2 text-muted" aria-live="polite">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-hi opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-hi" />
                </span>
                {profile.availability}
              </p>
              <p className="label-mono text-ink/45">{profile.timezone}</p>
            </div>
          </div>
        </aside>
      </div>
    </motion.header>
  );
}
