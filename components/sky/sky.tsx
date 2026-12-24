"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { StarField } from "@/components/sky/star-field";

type Mode = "pending" | "webgl" | "fallback";

const SkyWebGL = dynamic(
  () => import("@/components/sky/sky-webgl").then((module) => module.SkyWebGL),
  { ssr: false },
);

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
  const [mode, setMode] = useState<Mode>("pending");

  useEffect(() => {
    let disposed = false;

    // Decide and mount after first paint; the headline is the LCP element.
    const start = () => {
      if (disposed) return;
      if (isConstrainedDevice() || !hasWebGL()) {
        setMode("fallback");
        return;
      }
      setMode("webgl");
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
      {mode === "webgl" ? <SkyWebGL onFail={() => setMode("fallback")} /> : null}
    </div>
  );
}
