"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { m, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";

/**
 * Wraps the list of steps and adds a progress rail that draws itself as the
 * visitor scrolls through the steps:
 * - desktops: a horizontal rail above the cards, with one node per step
 *   (centred over its column) that lights up and grows as the line reaches it;
 * - phones: a vertical rail down the left of the stacked cards;
 * - tablets (2 x 2 grid): no rail.
 * The fill is a scaled bar (transform only), driven by scroll progress and
 * smoothed with a spring. With reduced motion it is simply drawn.
 */
export function Timeline({ steps, children }: { steps: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22, restDelta: 0.001 });
  const fill = reduce ? 1 : progress;

  return (
    <div ref={ref} className="relative">
      {/* Desktop rail */}
      <div aria-hidden="true" className="relative mb-8 hidden h-6 lg:block">
        <span className="absolute top-1/2 right-[12.5%] left-[12.5%] h-1 -translate-y-1/2 rounded-full bg-line" />
        <m.span
          style={{ scaleX: fill, originX: 0 }}
          className="absolute top-1/2 right-[12.5%] left-[12.5%] h-1 -translate-y-1/2 rounded-full bg-linear-to-r from-brand-strong via-brand to-brand-light"
        />
        {Array.from({ length: steps }, (_, i) => (
          <Node key={i} index={i} steps={steps} progress={progress} reduce={!!reduce} />
        ))}
      </div>

      {/* Phone rail */}
      <div aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-1 rounded-full bg-line sm:hidden">
        <m.span
          style={{ scaleY: fill, originY: 0 }}
          className="absolute inset-0 rounded-full bg-linear-to-b from-brand-strong via-brand to-brand-light"
        />
      </div>

      <div className="pl-7 sm:pl-0">{children}</div>
    </div>
  );
}

/** A step's node on the desktop rail: grey, then blue and larger once the line reaches it. */
function Node({ index, steps, progress, reduce }: { index: number; steps: number; progress: MotionValue<number>; reduce: boolean }) {
  // The line spans from the first node to the last: node i sits at i / (steps - 1) of it.
  const at = index / (steps - 1);
  const lit = useTransform(progress, [Math.max(0, at - 0.06), at], [0, 1]);
  const scale = useTransform(lit, [0, 1], [0.7, 1.15]);
  return (
    <span
      className="absolute top-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white ring-4 ring-line"
      style={{ left: `${12.5 + (75 * index) / (steps - 1)}%` }}
    >
      <m.span
        style={reduce ? undefined : { opacity: lit, scale }}
        className="absolute -inset-1 rounded-full bg-brand-strong shadow-[0_0_0_6px_rgb(0_168_232/0.18)]"
      />
    </span>
  );
}

/**
 * Lines that draw themselves as the visitor scrolls through `children`
 * (service-page process steps): a horizontal line on desktops and a vertical
 * one on phones and tablets, each over a faint track. Pass the position
 * classes for each line. Transform only; drawn in full for reduced motion.
 */
export function ProgressLines({
  horizontal,
  vertical,
  className,
  children,
}: {
  horizontal: string;
  vertical: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const fill = reduce ? 1 : progress;
  return (
    <div ref={ref} className={className}>
      <span aria-hidden="true" className={`${horizontal} bg-line`} />
      <m.span
        aria-hidden="true"
        style={{ scaleX: fill, originX: 0 }}
        className={`${horizontal} bg-linear-to-r from-brand-strong via-brand to-brand-light`}
      />
      <span aria-hidden="true" className={`${vertical} bg-line`} />
      <m.span
        aria-hidden="true"
        style={{ scaleY: fill, originY: 0 }}
        className={`${vertical} bg-linear-to-b from-brand-strong via-brand to-brand-light`}
      />
      {children}
    </div>
  );
}
