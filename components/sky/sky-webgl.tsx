"use client";

import { useEffect, useRef } from "react";
import { createSkyScene } from "@/components/sky/hero-scene";
import { prefersReducedMotion, subscribeAscent } from "@/lib/ascent";

/**
 * Browser-only WebGL sky. This module is loaded with `ssr: false`, so Three.js
 * stays out of the Worker bundle and the server HTML stays lightweight.
 */
export function SkyWebGL({ onFail }: { onFail: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let scene: ReturnType<typeof createSkyScene>;
    let unsubscribed: (() => void) | undefined;

    try {
      scene = createSkyScene(canvas, { reducedMotion: prefersReducedMotion() });
      unsubscribed = subscribeAscent((value) => scene.setAscent(value));
      canvas.style.opacity = "1";
    } catch {
      queueMicrotask(onFail);
      return;
    }

    return () => {
      unsubscribed?.();
      scene.destroy();
    };
  }, [onFail]);

  return <canvas ref={canvasRef} className="sky__canvas" style={{ opacity: 0 }} aria-hidden="true" />;
}
