"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/studio/motion";

/**
 * Fades [data-reveal] elements in as they enter the viewport. Content is fully
 * visible until this runs, and stays visible with reduced motion. Pass the
 * page-transition state as `ready` so entrances wait for the curtain to lift.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(ready = true) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    root.setAttribute("data-ready", "");
    return () => root.removeAttribute("data-ready");
  }, []);

  useEffect(() => {
    const root = ref.current;
    if (!root || !ready || !root.hasAttribute("data-ready")) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ready]);

  return ref;
}
