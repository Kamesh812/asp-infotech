"use client";

import { useEffect } from "react";

/**
 * One IntersectionObserver for the whole page. Any element with a
 * `data-reveal` attribute fades and slides up (CSS in globals.css) the first
 * time it scrolls into view. Server Components only add the attribute; this
 * tiny client component does the watching, so no section needs to become a
 * Client Component just to animate.
 *
 * Mounted once at the end of app/page.tsx (not the layout), so it starts
 * only after the page's own markup has been hydrated by React. It marks
 * elements with a separate `data-revealed` attribute instead of a class,
 * because React leaves attributes it did not render alone: changing
 * `className` before hydration causes a mismatch warning. Renders nothing.
 */
export function RevealObserver() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");

    // Very old browsers: show everything immediately.
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.setAttribute("data-revealed", ""));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            observer.unobserve(entry.target); // animate once only
          }
        }
      },
      // Start when 15% is visible, a little before the element reaches the bottom edge
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
