"use client";

/**
 * The ascent controller.
 *
 * Scroll progress 0..1 is written to a CSS variable on <html> (--ascent) so the
 * background, star visibility and hero fade can be driven without React state.
 * The WebGL scene subscribes to the same value.
 */

type Listener = (value: number) => void;

const listeners = new Set<Listener>();
let current = 0;

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = clamp((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function setAscent(value: number): void {
  const next = clamp(value);
  current = next;

  if (typeof document !== "undefined") {
    const style = document.documentElement.style;
    style.setProperty("--ascent", next.toFixed(4));
    // The hero copy holds while the sky rises, then leaves near the end of
    // the pinned section rather than ghosting out halfway through.
    style.setProperty("--hero-fade", (1 - smoothstep(0.2, 0.42, next)).toFixed(3));
    style.setProperty("--hero-lift", `${(-next * 90).toFixed(1)}px`);
    style.setProperty("--sky-stars", Math.min(1, 0.25 + next * 1.1).toFixed(3));
  }

  listeners.forEach((listener) => listener(next));
}

export function getAscent(): number {
  return current;
}

export function subscribeAscent(listener: Listener): () => void {
  listeners.add(listener);
  listener(current);
  return () => {
    listeners.delete(listener);
  };
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
