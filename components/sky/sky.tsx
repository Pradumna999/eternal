"use client";

import { useEffect, useRef, useState } from "react";
import { StarField } from "@/components/sky/star-field";
import { prefersReducedMotion, subscribeAscent } from "@/lib/ascent";

type Mode = "pending" | "webgl" | "fallback";

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    return context !== null;
  } catch {
    return false;
  }
}

function isConstrainedDevice(): boolean {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection;
  if (connection?.saveData) return true;
  if (typeof memory === "number" && memory <= 2) return true;
  return window.matchMedia("(max-width: 380px) and (max-height: 700px)").matches;
}

export function Sky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("pending");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let destroy: (() => void) | undefined;
    let unsubscribed: (() => void) | undefined;

    // Decide and load after first paint; the headline is the LCP element.
    const start = () => {
      if (disposed) return;
      const reduced = prefersReducedMotion();

      if (isConstrainedDevice() || !hasWebGL()) {
        setMode("fallback");
        return;
      }

      void import("@/components/sky/hero-scene")
        .then(({ createSkyScene }) => {
          if (disposed) return;
          try {
            const scene = createSkyScene(canvas, { reducedMotion: reduced });
            destroy = scene.destroy;
            unsubscribed = subscribeAscent((value) => scene.setAscent(value));
            setMode("webgl");
          } catch {
            setMode("fallback");
          }
        })
        .catch(() => {
          if (!disposed) setMode("fallback");
        });
    };

    let cancel = () => {};
    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(start, { timeout: 2200 });
      cancel = () => window.cancelIdleCallback?.(handle);
    } else {
      const handle = window.setTimeout(start, 400);
      cancel = () => window.clearTimeout(handle);
    }

    return () => {
      disposed = true;
      cancel();
      unsubscribed?.();
      destroy?.();
    };
  }, []);

  return (
    <div className="sky" aria-hidden="true">
      {mode === "fallback" ? (
        <>
          <StarField />
          <div className="sky__glow" />
        </>
      ) : null}
      <canvas
        ref={canvasRef}
        className="sky__canvas"
        style={{ opacity: mode === "webgl" ? 1 : 0 }}
      />
    </div>
  );
}
