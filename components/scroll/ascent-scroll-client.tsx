"use client";

import { useEffect } from "react";
import { getAscent, prefersReducedMotion, setAscent } from "@/lib/ascent";

/**
 * One ScrollTrigger drives the whole ascent: background depth, star
 * visibility, hero fade. If GSAP fails to load, the page still works; the sky
 * simply stays at its first frame.
 */
export function AscentScrollClient() {
  useEffect(() => {
    if (prefersReducedMotion()) {
      setAscent(0);
      return;
    }

    const zone = document.querySelector<HTMLElement>("[data-ascent-zone]");
    if (!zone) return;

    let cancelled = false;
    let started = false;
    let cleanup: (() => void) | undefined;

    // Nothing moves until the visitor scrolls, so GSAP is fetched on the first
    // scroll rather than on load. The page is complete at ascent 0 without it.
    const begin = () => {
      if (started || cancelled) return;
      started = true;
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([gsapModule, scrollTriggerModule]) => {
          if (cancelled) return;
          const gsap = gsapModule.gsap;
          const { ScrollTrigger } = scrollTriggerModule;
          gsap.registerPlugin(ScrollTrigger);

          const trigger = ScrollTrigger.create({
            trigger: zone,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => setAscent(self.progress),
            onRefresh: (self) => setAscent(self.progress),
          });

          setAscent(getAscent() || 0);
          cleanup = () => trigger.kill();
        },
      );
    };

    if (window.scrollY > 0) begin();
    window.addEventListener("scroll", begin, { passive: true, once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", begin);
      cleanup?.();
    };
  }, []);

  return null;
}
