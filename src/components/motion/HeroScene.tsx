"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useState } from "react";
import { m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/*
 * Motion pieces used only by the homepage hero. The hero is the top of the
 * page, so these read the window's scroll position directly.
 */

/**
 * A hero layer that moves with the scroll at its own speed (`speed` x the
 * scroll distance; positive = moves down, i.e. slower than the page),
 * optionally fading and shrinking as the hero scrolls away. Static for
 * reduced motion.
 */
export function HeroLayer({
  speed = 0,
  fadeOut = false,
  className,
  style,
  decorative = true,
  children,
}: {
  speed?: number;
  fadeOut?: boolean;
  className?: string;
  style?: CSSProperties;
  decorative?: boolean;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 900 * speed], { clamp: false });
  const opacity = useTransform(scrollY, [0, 650], [1, fadeOut ? 0.15 : 1]);
  const scale = useTransform(scrollY, [0, 650], [1, fadeOut ? 0.94 : 1]);
  if (reduce) {
    return (
      <div aria-hidden={decorative || undefined} className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <m.div aria-hidden={decorative || undefined} className={className} style={{ ...style, y, opacity, scale }}>
      {children}
    </m.div>
  );
}

/** True on devices with a precise pointer (mouse / trackpad), after mount. */
function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return fine;
}

/**
 * A soft blue light that follows the mouse across the hero (desktops only),
 * trailing slightly behind it on a spring. Hidden for reduced motion and on
 * touch screens.
 */
export function MouseSpotlight() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 120, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 22, mass: 0.6 });

  useEffect(() => {
    if (reduce || !fine) return;
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY + window.scrollY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, fine, x, y]);

  if (reduce || !fine) return null;
  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 -mt-[280px] -ml-[280px] size-[560px] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.35)_0%,rgb(0_119_200/0.08)_38%,transparent_70%)]"
      style={{ x: sx, y: sy }}
    />
  );
}

/** Flat-topped hexagon outline (the site's honeycomb shape). */
function Hexagon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 88" className={className} fill="none" aria-hidden="true">
      <polygon points="25,1 75,1 99,44 75,87 25,87 1,44" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const shapes = [
  // position, size, colour/opacity, float distance (px), duration (s), scroll speed, rotation range
  { cls: "top-[16%] left-[6%] w-24 text-brand-light/30", float: 22, dur: 7, speed: 0.35, turn: 8 },
  { cls: "top-[58%] left-[12%] w-14 text-brand/40", float: 16, dur: 5.5, speed: 0.6, turn: -10 },
  { cls: "top-[22%] right-[8%] w-32 text-brand-light/25", float: 26, dur: 8, speed: 0.2, turn: -6 },
  { cls: "top-[62%] right-[14%] w-16 text-brand-light/35", float: 18, dur: 6.5, speed: 0.5, turn: 12 },
  { cls: "top-[8%] left-[38%] w-10 text-brand/30", float: 12, dur: 6, speed: 0.75, turn: 15 },
];

/**
 * Hexagon outlines floating gently in the hero background, each at its own
 * pace and each moving with the scroll at a different speed (layered
 * depth). Decorative; hidden on phones; still for reduced motion.
 */
export function FloatingShapes() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
      {shapes.map((shape, i) => (
        <ShapeLayer key={i} shape={shape} reduce={!!reduce} scrollY={scrollY} />
      ))}
    </div>
  );
}

function ShapeLayer({
  shape,
  reduce,
  scrollY,
}: {
  shape: (typeof shapes)[number];
  reduce: boolean;
  scrollY: ReturnType<typeof useScroll>["scrollY"];
}) {
  const y = useTransform(scrollY, [0, 900], [0, -900 * shape.speed], { clamp: false });
  return (
    <m.div className={`absolute ${shape.cls}`} style={reduce ? undefined : { y }}>
      <m.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={
          reduce
            ? { opacity: 1, scale: 1 }
            : { opacity: 1, scale: 1, y: [0, -shape.float, 0], rotate: [0, shape.turn, 0] }
        }
        transition={{
          opacity: { duration: 1.2, delay: 0.6 },
          scale: { duration: 1.2, delay: 0.6, ease: [0.33, 1, 0.68, 1] },
          y: { duration: shape.dur, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: shape.dur * 1.3, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <Hexagon className="w-full" />
      </m.div>
    </m.div>
  );
}
