import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";

/**
 * The hero copy arrives on a CSS timeline, not JavaScript: it is the LCP
 * element and it must never wait for hydration. The order matches the sky —
 * stars, then the horizon, then the headline settling.
 */
function delay(ms: number): CSSProperties {
  return { "--settle-delay": `${ms}ms` } as CSSProperties;
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__sticky">
        <div className="hero__rail" aria-hidden="true" />
        <div className="container-page hero__content">
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12 xl:col-span-11">
              <h1 id="hero-title" className="h-display hero__settle max-w-[14ch] text-starlight" style={delay(380)}>
                Our future is bigger than one planet.
              </h1>
            </div>
            <p
              className="hero__settle col-span-12 mt-7 max-w-[46ch] text-[1.0625rem] leading-[1.65] text-dust sm:col-span-9 sm:text-[1.125rem] lg:col-span-6 lg:mt-8"
              style={delay(940)}
            >
              {site.heroSubline}
            </p>
            <div className="hero__settle col-span-12 mt-9 flex flex-wrap gap-3" style={delay(1150)}>
              <Link href="/community" className="btn btn--primary">
                Join the community
              </Link>
              <Link href="/about" className="btn btn--quiet">
                Read the vision
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
