import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { communityUrl } from "@/lib/site";

/**
 * The hero copy arrives on a CSS timeline, not JavaScript: it is the LCP
 * element and it must never wait for hydration. The order matches the sky —
 * stars, then the horizon, then the headline settling.
 */
function delay(ms: number): CSSProperties {
  return { "--settle-delay": `${ms}ms` } as CSSProperties;
}

const frontierLinks = [
  { index: "01", label: "Space & Cosmic Data", href: "/space-tech" },
  { index: "02", label: "Science & Research Tools", href: "/materials" },
  { index: "03", label: "AI Core & New Models", href: "/ai-ml" },
  { index: "04", label: "Open Roles", href: "/careers" },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__sticky">
        <div className="hero__rail" aria-hidden="true" />
        <div className="container-page hero__content">
          <div className="grid grid-cols-12 gap-x-6">
            <div className="hero__settle col-span-12 mb-5 flex items-center gap-3" style={delay(220)}>
              <span className="inline-block h-1.5 w-1.5 bg-foil" aria-hidden="true" />
              <p className="data tracking-[0.06em] text-starlight/80 uppercase">
                Eternal Labs · Space · Science · AI
              </p>
            </div>

            <div className="col-span-12 xl:col-span-11">
              <h1
                id="hero-title"
                className="h-display hero__settle max-w-[16ch] text-[clamp(2.4rem,6vw,4.9rem)] text-starlight"
                style={delay(380)}
              >
                {site.heroHeadline}
              </h1>
            </div>

            <p
              className="hero__settle col-span-12 mt-6 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-dust sm:col-span-9 sm:text-[1.125rem] lg:col-span-6 lg:mt-7"
              style={delay(900)}
            >
              {site.heroSubline}
            </p>

            <div className="hero__settle col-span-12 mt-8 flex flex-wrap gap-3" style={delay(1100)}>
              <Link href="/careers" className="btn btn--primary">
                Apply Now
              </Link>
              {communityUrl ? (
                <a href={communityUrl} className="btn btn--quiet" rel="noreferrer noopener">
                  Join us on Discord
                </a>
              ) : (
                <Link href="/community" className="btn btn--quiet">
                  Join the community
                </Link>
              )}
            </div>

            <nav
              aria-label="Frontiers"
              className="hero__settle col-span-12 mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-twilight/70 pt-5 sm:grid-cols-4 lg:mt-12"
              style={delay(1280)}
            >
              {frontierLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-baseline gap-2.5 text-[0.875rem] text-dust transition-colors hover:text-starlight"
                >
                  <span className="data text-[0.75rem] text-foil/90">{item.index}</span>
                  <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-foil">
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
