"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, type HTMLMotionProps } from "motion/react";

// One place for timing, so every section moves the same way.
// easeOut for things arriving, easeMove for things travelling, spring for small pops.
export const easeOut = [0.22, 1, 0.36, 1] as const;
export const easeMove = [0.65, 0, 0.35, 1] as const;
export const spring = { type: "spring", damping: 18, stiffness: 180, mass: 0.8 } as const;

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({
  delay = 0,
  y = 24,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: easeOut, delay }}
      {...props}
    />
  );
}

/** Starts false, turns true once the element has scrolled into view. */
export function useSeen<T extends Element>(amount = 0.4) {
  const ref = useRef<T>(null);
  const seen = useInView(ref, { once: true, amount });
  return [ref, seen] as const;
}

/**
 * Counts from 0 to `to` when `run` turns true, formatted by `format`.
 * Shows the final value straight away for reduced motion, and in the server HTML,
 * so the real number is always there for search engines and screen readers.
 */
export function useCount(to: number, run: boolean, { duration = 1.4, delay = 0 } = {}) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);
  const started = useRef(false);

  useEffect(() => {
    if (reduce || !run || started.current) return;
    started.current = true;
    setValue(0);
    const controls = animate(0, to, { duration, delay, ease: easeOut, onUpdate: setValue });
    return () => controls.stop();
  }, [run, reduce, to, duration, delay]);

  return value;
}

/** A number that counts up when it scrolls into view. */
export function CountUp({
  to,
  format = (n) => Math.round(n).toLocaleString("en-US"),
  className,
  delay = 0,
  duration,
}: {
  to: number;
  format?: (n: number) => string;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const [ref, seen] = useSeen<HTMLSpanElement>(0.6);
  const value = useCount(to, seen, { delay, duration });
  return (
    <span ref={ref} className={className}>
      <span aria-hidden>{format(value)}</span>
      <span className="sr-only">{format(to)}</span>
    </span>
  );
}

/** 16800 → "16.8K", like the app's compactFormatted. */
export function compact(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return Math.round(n).toString();
}
