"use client";

import { useEffect } from "react";

/**
 * Keeps a floating button out of the way on phones and tablets (below
 * 1024px), where it would otherwise sit on top of page content:
 * - while the enquiry form (#enquiry) is anywhere on screen, and
 * - while an important call to action (marked `data-float-avoid`) passes
 *   through the bottom of the screen, where the button sits,
 * the button fades out and leaves the keyboard order. It comes back as soon
 * as they scroll away. Desktops have room beside the content, so the button
 * stays put there.
 *
 * Renders nothing; it only sets `data-hidden` on the button with `targetId`.
 */
export function FloatingButtonGuard({ targetId }: { targetId: string }) {
  useEffect(() => {
    const button = document.getElementById(targetId);
    if (!button) return;

    const small = window.matchMedia("(max-width: 1023px)");
    const visible = new Set<Element>();

    const update = () => {
      const hide = small.matches && visible.size > 0;
      button.toggleAttribute("data-hidden", hide);
      if (hide) {
        button.setAttribute("tabindex", "-1");
        button.setAttribute("aria-hidden", "true");
      } else {
        button.removeAttribute("tabindex");
        button.removeAttribute("aria-hidden");
      }
    };
    const track: IntersectionObserverCallback = (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      update();
    };

    // The form: anywhere on screen (its fields span the full width on phones)
    const formObserver = new IntersectionObserver(track);
    const form = document.getElementById("enquiry");
    if (form) formObserver.observe(form);

    // Calls to action: only while in the bottom 18% of the screen
    const ctaObserver = new IntersectionObserver(track, {
      rootMargin: "-82% 0px 0px 0px",
    });
    document
      .querySelectorAll("[data-float-avoid]")
      .forEach((el) => ctaObserver.observe(el));

    small.addEventListener("change", update);
    return () => {
      formObserver.disconnect();
      ctaObserver.disconnect();
      small.removeEventListener("change", update);
    };
  }, [targetId]);

  return null;
}
