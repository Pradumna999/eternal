"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/ascent";

type Setup = (root: SVGSVGElement, gsap: typeof import("gsap").gsap) => (() => void) | void;

/**
 * Draws a scene once when it scrolls into view, then leaves it alone.
 * The markup is already in its final state, so with reduced motion (or without
 * JavaScript) the illustration is simply a finished drawing.
 */
export function useSceneDraw(setup: Setup) {
  const ref = useRef<SVGSVGElement>(null);
  const setupRef = useRef(setup);

  useEffect(() => {
    setupRef.current = setup;
  });

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    let cancelled = false;
    let started = false;
    let cleanup: (() => void) | undefined;

    // GSAP is only fetched when the drawing is about to be seen. On a phone
    // these figures are a few screens down, so the first load stays light.
    const begin = () => {
      if (started || cancelled) return;
      started = true;
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([gsapModule, scrollTriggerModule]) => {
          if (cancelled) return;
          const gsap = gsapModule.gsap;
          const { ScrollTrigger } = scrollTriggerModule;
          gsap.registerPlugin(ScrollTrigger);
          cleanup = setupRef.current(root, gsap) ?? undefined;
        },
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          begin();
        }
      },
      { rootMargin: "240px 0px" },
    );
    observer.observe(root);

    return () => {
      cancelled = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);

  return ref;
}
