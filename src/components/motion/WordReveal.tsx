"use client";

import { m, type Variants } from "motion/react";
import { EASE } from "./Motion";

const line: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };

// Each word rises out of its own mask from below the line (110% of its
// height), tilted back slightly, sharpening from transparent: y, rotateX,
// clip-path and opacity together.
const word: Variants = {
  hidden: { y: "110%", rotateX: -55, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
  show: {
    y: "0%",
    rotateX: 0,
    opacity: 1,
    clipPath: "inset(0% 0% -20% 0%)",
    transition: { duration: 1.05, ease: EASE, opacity: { duration: 0.5, ease: "easeOut" } },
  },
};

/**
 * The hero headline, word by word. Lives inside the server-rendered <h1>,
 * so the heading text stays in the page HTML. `gradientLine` gets the brand
 * gradient: each of its words carries a slice of one gradient, so the line
 * still reads as a single sweep of colour.
 */
export function WordReveal({ lines, gradientLine }: { lines: string[]; gradientLine?: number }) {
  return (
    <m.span data-motion="" variants={line} className="block">
      {lines.map((text, lineIndex) => {
        const words = text.split(" ");
        const gradient = lineIndex === gradientLine;
        return (
          <span key={text} className="block">
            {words.map((w, i) => (
              <span key={i}>
                <span className="inline-block overflow-hidden pb-[0.08em] align-bottom [perspective:600px]">
                  <m.span
                    data-motion=""
                    variants={word}
                    className={
                      gradient
                        ? "inline-block origin-bottom bg-linear-to-r from-brand-light via-navy to-brand-deep bg-clip-text text-transparent"
                        : "inline-block origin-bottom"
                    }
                    style={
                      gradient
                        ? {
                            backgroundSize: `${words.length * 100}% 100%`,
                            backgroundPosition: words.length > 1 ? `${(i / (words.length - 1)) * 100}% 0` : "0 0",
                          }
                        : undefined
                    }
                  >
                    {w}
                  </m.span>
                </span>
                {i < words.length - 1 && " "}
              </span>
            ))}
          </span>
        );
      })}
    </m.span>
  );
}
