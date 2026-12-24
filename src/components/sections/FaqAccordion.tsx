"use client";

import { useId, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import type { Faq } from "@/lib/content";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/motion/Motion";

/**
 * Accessible FAQ accordion (WAI-ARIA accordion pattern).
 *
 * - Each question is a real <button> inside an <h3>, with aria-expanded and
 *   aria-controls; each answer is a region labelled by its question.
 *   Buttons are reachable with Tab and work with Enter and Space.
 * - One answer open at a time per accordion: opening one closes the other;
 *   clicking an open question closes it.
 * - Answers open and close with a short Motion height-and-fade animation
 *   (instant for reduced motion); the icon turns from plus to minus.
 * - Closed answers are `inert`, so screen readers and Tab skip them.
 * - Without JavaScript every answer is shown (the <noscript> rule in
 *   FaqSection), so the content is never lost.
 */
export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const reduce = useReducedMotion();

  return (
    <ul className="space-y-4">
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${base}-question-${i}`;
        const panelId = `${base}-answer-${i}`;
        return (
          <li
            key={item.question}
            className={cn(
              "rounded-xl bg-white ring-1 transition-[box-shadow] duration-300",
              isOpen
                ? "shadow-[0_18px_40px_-24px_rgb(0_119_200/0.45)] ring-brand/40"
                : "ring-line hover:shadow-[0_12px_30px_-22px_rgb(16_20_24/0.35)] hover:ring-brand/30",
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left text-[16px] leading-snug font-bold transition-colors duration-200 sm:px-6 sm:py-5 sm:text-[17px]",
                  isOpen ? "text-brand-strong" : "text-ink hover:text-brand-strong",
                )}
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-300",
                    isOpen ? "bg-brand-strong text-white" : "bg-brand-tint text-brand-strong",
                  )}
                >
                  <m.span
                    className="grid place-items-center"
                    initial={false}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                  >
                    {isOpen ? <Minus size={16} strokeWidth={2.5} /> : <Plus size={16} strokeWidth={2.5} />}
                  </m.span>
                </span>
              </button>
            </h3>
            <m.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-faq-panel=""
              inert={!isOpen}
              initial={false}
              animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
              className="overflow-hidden"
            >
              <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-soft sm:px-6 sm:pb-6 sm:text-[16px]">
                {item.answer}
              </p>
            </m.div>
          </li>
        );
      })}
    </ul>
  );
}
