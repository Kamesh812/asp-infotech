"use client";

/**
 * Motion (motion/react) building blocks for the homepage.
 *
 * The homepage sections stay Server Components: these small Client
 * Components wrap server-rendered markup and animate it, so page text and
 * icons are not shipped to the browser as JavaScript.
 *
 * - MotionProvider: LazyMotion with the `domAnimation` feature set (smaller
 *   bundle, `m` components only) and MotionConfig `reducedMotion="user"`, so
 *   visitors who ask for less motion get no movement (opacity only).
 * - Stagger: a container that reveals its children one after another,
 *   on mount (hero) or when scrolled into view.
 * - Item: one revealed element. Inside a Stagger it follows its parent;
 *   with `self` it watches the viewport itself (used in card grids, so cards
 *   further down a phone screen are not revealed off-screen). Optional
 *   spring hover lift.
 * - HoverPart: a part of a hovered Item that reacts too (image zoom, icon
 *   tilt, arrow nudge, icon spring entrance).
 * - SpringHover: spring scale on hover and press, for buttons.
 * - ParallaxLayer: gentle scroll (and optional pointer) parallax for
 *   decorative layers.
 *
 * Every element that starts hidden carries `data-motion`; a <noscript> rule
 * on the homepage shows them all when JavaScript is off.
 */

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Transition,
  type Variants,
} from "motion/react";

/**
 * One easing curve and one spring for the whole site.
 * EASE is a smooth ease-out (cubic): the movement is spread over the whole
 * duration, so a reveal reads as travel, not as a quick fade.
 * SPRING settles with a slight, controlled overshoot.
 */
export const EASE = [0.33, 1, 0.68, 1] as const;
export const SPRING: Transition = { type: "spring", stiffness: 260, damping: 20, mass: 0.8 };

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/* -------------------------------------------------------------------------- */
/* Reveal variants                                                            */
/* -------------------------------------------------------------------------- */

export type Reveal = "up" | "card" | "zoom" | "mask" | "left" | "right" | "fade" | "rise";

/*
 * Opacity finishes in the first part of each reveal while the movement runs
 * for the full duration, so the travel stays visible instead of looking like
 * a fade.
 */
const fadeIn = (duration: number) => ({ duration: duration * 0.6, ease: "easeOut" as const });

const reveal: Record<Reveal, Variants> = {
  // Text and headings: 56px rise
  up: {
    hidden: { opacity: 0, y: 56 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, opacity: fadeIn(0.9) } },
  },
  // Cards: 60px rise while growing from 92%
  card: {
    hidden: { opacity: 0, y: 60, scale: 0.92 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.95, ease: EASE, opacity: fadeIn(0.95) } },
  },
  // Bands and panels: grow from 85% with a 50px rise
  zoom: {
    hidden: { opacity: 0, scale: 0.85, y: 50 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 1, ease: EASE, opacity: fadeIn(1) } },
  },
  // Clipping-mask reveal: the element opens out from a small rounded window.
  // Browsers measure visibility through clip-path and this mask starts at
  // about 18% of the element, so give it a small `amount` (e.g. 0.05).
  mask: {
    hidden: { opacity: 0, clipPath: "inset(30% 28% 30% 28% round 40px)", y: 70 },
    show: {
      opacity: 1,
      // Ends outside the box (negative inset), so the element's shadow is not cut off.
      clipPath: "inset(-15% -15% -15% -15% round 12px)",
      y: 0,
      transition: { duration: 1.1, ease: EASE, opacity: fadeIn(0.6) },
    },
  },
  left: {
    hidden: { opacity: 0, x: -90 },
    show: { opacity: 1, x: 0, transition: { duration: 1, ease: EASE, opacity: fadeIn(1) } },
  },
  right: {
    hidden: { opacity: 0, x: 90 },
    show: { opacity: 1, x: 0, transition: { duration: 1, ease: EASE, opacity: fadeIn(1) } },
  },
  fade: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
  },
  // Small items in a sequence (form fields, checklist lines): a short 18px rise
  rise: {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, opacity: fadeIn(0.6) } },
  },
};

/** Spring hover lift for cards (y in px). */
const lift = (y: number): Variants => ({ hover: { y, transition: SPRING } });

type Tag = "div" | "ul" | "ol" | "li" | "p" | "span" | "dl";

type CommonProps = {
  as?: Tag;
  className?: string;
  style?: CSSProperties;
  id?: string;
  children?: ReactNode;
};

// Reveal once the element is a quarter visible and clear of the bottom 12% of
// the screen, i.e. where the visitor is looking, not while it is still at the
// very bottom edge.
const VIEWPORT = { once: true, amount: 0.25, margin: "0px 0px -12% 0px" } as const;

/* -------------------------------------------------------------------------- */
/* Stagger                                                                    */
/* -------------------------------------------------------------------------- */

export function Stagger({
  as = "div",
  stagger = 0.1,
  delay = 0,
  trigger = "view",
  variant,
  ...rest
}: CommonProps & {
  stagger?: number;
  delay?: number;
  trigger?: "view" | "mount";
  /** Also animate the container itself (e.g. a panel sliding in), then its children in turn. */
  variant?: Reveal;
}) {
  const Tag = m[as];
  const own = variant ? reveal[variant] : undefined;
  const ownShow = (own?.show ?? {}) as { transition?: Transition };
  const variants: Variants = {
    hidden: own?.hidden ?? {},
    show: {
      ...(own?.show as object),
      transition: { ...ownShow.transition, staggerChildren: stagger, delayChildren: delay },
    },
  };
  return (
    <Tag
      data-motion=""
      variants={variants}
      initial="hidden"
      {...(trigger === "mount" ? { animate: "show" } : { whileInView: "show", viewport: VIEWPORT })}
      {...rest}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Item                                                                       */
/* -------------------------------------------------------------------------- */

export function Item({
  as = "div",
  variant = "up",
  hover,
  self = false,
  delay = 0,
  amount,
  onMount = false,
  ...rest
}: CommonProps & {
  variant?: Reveal;
  /** Spring lift on hover, in px (e.g. -8). Also passes "hover" to HoverPart children. */
  hover?: number;
  /** Watch the viewport itself instead of following a parent Stagger. */
  self?: boolean;
  /** Extra delay in seconds (self-triggered items). */
  delay?: number;
  /** Share of the element that must be visible to trigger (self-triggered items). */
  amount?: number;
  /** Reveal on page load instead of on scroll (hero elements). */
  onMount?: boolean;
}) {
  const Tag = m[as];
  const base = reveal[variant];
  const show = base.show as { transition?: Transition };
  // A delay must also reach the separate opacity timing, or the element would
  // fade in on time and only start moving after the delay.
  const delayed = (t: Transition | undefined): Transition => {
    const own = (t ?? {}) as Transition & { opacity?: Transition };
    return { ...own, delay, ...(own.opacity ? { opacity: { ...own.opacity, delay } } : {}) };
  };
  const variants: Variants = {
    ...base,
    ...(delay ? { show: { ...base.show, transition: delayed(show.transition) } } : {}),
    ...(hover ? lift(hover) : {}),
  };
  // An element with its own hover animation "controls" its variants in
  // Motion and no longer follows its parent's reveal, so it always watches
  // the viewport itself.
  const own = self || !!hover || onMount;
  const trigger = onMount
    ? { animate: "show" }
    : { whileInView: "show", viewport: amount ? { ...VIEWPORT, amount } : VIEWPORT };
  return (
    <Tag
      data-motion=""
      variants={variants}
      {...(own ? { initial: "hidden", ...trigger } : {})}
      {...(hover ? { whileHover: "hover" } : {})}
      {...rest}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* HoverPart                                                                  */
/* -------------------------------------------------------------------------- */

export type HoverPreset = "zoom" | "soft" | "icon" | "nudge" | "pop" | "popIcon" | "unzoom";

const POP: Transition = { type: "spring", stiffness: 380, damping: 16, mass: 0.8 };

const parts: Record<HoverPreset, Variants> = {
  // Photo inside a card: zooms, stays inside its frame (overflow hidden on the parent)
  zoom: { show: { scale: 1 }, hover: { scale: 1.12, transition: { duration: 0.7, ease: EASE } } },
  // Portrait photo: a gentle zoom on hover
  soft: { show: { scale: 1 }, hover: { scale: 1.04, transition: { duration: 0.7, ease: EASE } } },
  // Hexagon icon: lifts and tilts
  icon: { show: { y: 0, rotate: 0, scale: 1 }, hover: { y: -6, rotate: -12, scale: 1.15, transition: SPRING } },
  // Arrow: slides right
  nudge: { show: { x: 0 }, hover: { x: 8, transition: SPRING } },
  // Step number / badge: springs in from nothing after its card appears
  pop: {
    hidden: { opacity: 0, scale: 0 },
    show: { opacity: 1, scale: 1, transition: { ...POP, delay: 0.35 } },
  },
  // Icon that springs in turning, then tilts on hover
  popIcon: {
    hidden: { opacity: 0, scale: 0.3, rotate: -45 },
    show: { opacity: 1, scale: 1, rotate: 0, transition: { ...POP, delay: 0.25 } },
    hover: { rotate: -12, scale: 1.15, y: -4, transition: SPRING },
  },
  // Content inside a mask reveal: starts zoomed in and settles as the mask opens
  unzoom: {
    hidden: { scale: 1.25 },
    show: { scale: 1, transition: { duration: 1.4, ease: EASE } },
  },
};

export function HoverPart({ preset, className, style, children }: { preset: HoverPreset; className?: string; style?: CSSProperties; children?: ReactNode }) {
  const hidesFirst = "hidden" in parts[preset];
  return (
    <m.span {...(hidesFirst ? { "data-motion": "" } : {})} variants={parts[preset]} className={className} style={style}>
      {children}
    </m.span>
  );
}

/* -------------------------------------------------------------------------- */
/* SpringHover                                                                */
/* -------------------------------------------------------------------------- */

export function SpringHover({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <m.div className={className} whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: 0.94 }} transition={SPRING}>
      {children}
    </m.div>
  );
}

/* -------------------------------------------------------------------------- */
/* ParallaxLayer                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Moves its content by up to `scroll` px while its section scrolls through
 * the screen, and (with `pointer`) by up to `pointer` px towards the mouse.
 * Values are motion values: no React re-renders. Static for reduced motion.
 */
export function ParallaxLayer({
  scroll = 0,
  pointer = 0,
  decorative = true,
  className,
  style,
  children,
}: {
  scroll?: number;
  pointer?: number;
  /** Decorative layers are hidden from screen readers; pass false for real content. */
  decorative?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scrollY = useTransform(scrollYProgress, [0, 1], [scroll, -scroll]);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const y = useTransform([scrollY, sy] as const, ([a, b]: number[]) => a + b);

  useEffect(() => {
    if (!pointer || reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (event: PointerEvent) => {
      px.set(((event.clientX / window.innerWidth) * 2 - 1) * pointer);
      py.set(((event.clientY / window.innerHeight) * 2 - 1) * pointer);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointer, reduce, px, py]);

  if (reduce) {
    return (
      <div ref={ref} aria-hidden={decorative || undefined} className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <m.div ref={ref} aria-hidden={decorative || undefined} className={className} style={{ ...style, x: sx, y }}>
      {children}
    </m.div>
  );
}
