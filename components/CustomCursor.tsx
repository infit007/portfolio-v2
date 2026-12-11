"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const CURSOR_QUERY = "(pointer: fine) and (hover: hover)";

function subscribeCursor(onChange: () => void) {
  const query = window.matchMedia(CURSOR_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getCursorSupport() {
  return window.matchMedia(CURSOR_QUERY).matches;
}

const DOT = { stiffness: 900, damping: 55, mass: 0.15 } as const;
const RING = { stiffness: 300, damping: 28, mass: 0.35 } as const;

type CursorMode = { kind: "default" } | { kind: "link" } | { kind: "card"; label: string };

function isSameMode(a: CursorMode, b: CursorMode) {
  if (a.kind !== b.kind) return false;
  if (a.kind === "card" && b.kind === "card") return a.label === b.label;
  return true;
}

/**
 * Context-aware custom cursor: amber dot + trailing ring, ring expands over
 * links, and morphs into an obsidian label pill over cards marked with
 * `data-cursor`. Position is driven entirely by motion values (no React
 * re-render on mousemove) and it only mounts on fine-pointer desktops.
 */
export default function CustomCursor() {
  const finePointer = useSyncExternalStore(subscribeCursor, getCursorSupport, () => false);
  const reduceMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reduceMotion;

  const [mode, setMode] = useState<CursorMode>({ kind: "default" });
  const [visible, setVisible] = useState(false);
  const modeRef = useRef<CursorMode>({ kind: "default" });
  const visibleRef = useRef(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, RING);
  const ringY = useSpring(y, RING);
  const dotX = useSpring(x, DOT);
  const dotY = useSpring(y, DOT);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    function applyMode(next: CursorMode) {
      if (isSameMode(modeRef.current, next)) return;
      modeRef.current = next;
      setMode(next);
    }

    function updatePosition(clientX: number, clientY: number, target: EventTarget | null) {
      x.set(clientX);
      y.set(clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const element = target instanceof Element ? target : null;
      if (!element) return;

      /* Nested action links/buttons show the expanded amber ring, while the
         stretched card link (`data-card-link`) preserves the card's `data-cursor` pill. */
      const interactive = element.closest<HTMLElement>("a, button, [role='button']");
      if (interactive && !interactive.hasAttribute("data-card-link")) {
        applyMode({ kind: "link" });
        return;
      }

      const label = element.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      applyMode(label ? { kind: "card", label } : { kind: "default" });
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      updatePosition(event.clientX, event.clientY, event.target);
    }

    function handleMouseMove(event: MouseEvent) {
      updatePosition(event.clientX, event.clientY, event.target);
    }

    function handleLeave() {
      visibleRef.current = false;
      setVisible(false);
    }

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
      root.classList.remove("has-custom-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const onCard = mode.kind === "card";
  const onLink = mode.kind === "link";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Trailing ring — expands and tints amber over links */}
      <motion.div style={{ x: ringX, y: ringY }} className="absolute left-0 top-0">
        <motion.span
          animate={{
            opacity: visible && !onCard ? 1 : 0,
            scale: onLink ? 1.5 : 1,
            backgroundColor: onLink ? "rgba(245,158,11,0.20)" : "rgba(245,158,11,0)",
            borderColor: onLink ? "rgba(245,158,11,0.9)" : "rgba(217,119,6,0.55)",
          }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="block h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border"
        />
      </motion.div>

      {/* Core dot — shrinks while a link is hovered */}
      <motion.div style={{ x: dotX, y: dotY }} className="absolute left-0 top-0">
        <motion.span
          animate={{
            opacity: visible && !onCard ? 1 : 0,
            scale: onLink ? 0.45 : 1,
          }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="block h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        />
      </motion.div>

      {/* Card mode — obsidian label pill */}
      <motion.div style={{ x: ringX, y: ringY }} className="absolute left-0 top-0">
        <motion.span
          animate={{ opacity: visible && onCard ? 1 : 0, scale: onCard ? 1 : 0.9 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-accent/50 bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-bone"
        >
          {onCard ? mode.label : ""}
        </motion.span>
      </motion.div>
    </div>
  );
}
