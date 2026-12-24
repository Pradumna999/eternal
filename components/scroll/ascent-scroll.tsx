"use client";

import dynamic from "next/dynamic";

/**
 * Browser-only wrapper so the GSAP scroll controller is never bundled into the
 * Cloudflare Worker. It renders no markup.
 */
const AscentScrollClient = dynamic(
  () =>
    import("@/components/scroll/ascent-scroll-client").then(
      (module) => module.AscentScrollClient,
    ),
  { ssr: false },
);

export function AscentScroll() {
  return <AscentScrollClient />;
}
