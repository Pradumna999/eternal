import Link from "next/link";
import { DomainIllustration } from "@/components/domains/illustrations";
import { domains, type DomainEntry } from "@/content/domains";

function HighlightPills({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Key capabilities">
      {items.map((item) => (
        <li
          key={item}
          className="border border-twilight/80 bg-deep/60 px-2.5 py-1 font-mono text-[0.75rem] tracking-[-0.01em] text-starlight/85"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function DomainCopy({ domain }: { domain: DomainEntry }) {
  return (
    <div>
      <p className="data flex items-center gap-2.5 text-foil/95 uppercase">
        <span className="inline-block h-1.5 w-1.5 bg-foil" aria-hidden="true" />
        {domain.roleLabel}
      </p>
      <h3 className="h-section mt-3">{domain.name}</h3>
      <p className="mt-4 max-w-[38ch] font-display text-[1.25rem] leading-[1.3] tracking-[-0.012em] text-starlight/90">
        {domain.tagline}
      </p>
      <p className="mt-4 max-w-[48ch] text-[0.9375rem] leading-[1.7] text-dust">{domain.summary}</p>
      <HighlightPills items={domain.highlights} />
      <Link href={`/${domain.path}`} className="link mt-6 inline-block text-[0.9375rem]">
        Explore {domain.name} &rarr;
      </Link>
    </div>
  );
}

function MainDomainBand({ domain, index }: { domain: DomainEntry; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <article className="domain-band">
      <div className="container-page py-[clamp(3.75rem,7.5vw,6.75rem)]">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className={reversed ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}>
            <DomainIllustration name={domain.illustration} />
          </div>
          <div className={reversed ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"}>
            <DomainCopy domain={domain} />
          </div>
        </div>
      </div>
    </article>
  );
}

function AiCoreBand({ domain }: { domain: DomainEntry }) {
  return (
    <article className="border-t border-twilight/80 bg-deep/60">
      <div className="container-page py-[clamp(3.75rem,7.5vw,6.5rem)]">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="data flex items-center gap-2.5 text-foil/95 uppercase">
              <span className="inline-block h-1.5 w-1.5 bg-foil" aria-hidden="true" />
              {domain.roleLabel}
            </p>
            <h3 className="h-section mt-3">{domain.name}</h3>
            <p className="mt-4 max-w-[38ch] font-display text-[1.25rem] leading-[1.3] tracking-[-0.012em] text-starlight/90">
              {domain.tagline}
            </p>
            <p className="mt-4 max-w-[48ch] text-[0.9375rem] leading-[1.7] text-dust">
              {domain.summary}
            </p>
            <HighlightPills items={domain.highlights} />
            <Link href={`/${domain.path}`} className="link mt-6 inline-block text-[0.9375rem]">
              Explore {domain.name} &rarr;
            </Link>
          </div>

          <div className="lg:col-span-7">
            <DomainIllustration name={domain.illustration} />
          </div>
        </div>

        <div className="mt-12 grid gap-6 border-t border-twilight/70 pt-8 md:grid-cols-2">
          <div className="border border-twilight/70 bg-void/45 p-6">
            <p className="data text-foil/90">01 · Implemented Across Space &amp; Science</p>
            <h4 className="h-sub mt-2 text-starlight">Intelligence built into every frontier</h4>
            <p className="mt-2.5 text-[0.9375rem] leading-[1.7] text-dust">
              We embed domain-grounded AI directly into our main frontiers: hunting exoplanets in
              Kepler &amp; Hubble archives, analyzing Martian terrain, screening orbital close
              approaches in Astral, and accelerating crystal &amp; materials discovery.
            </p>
          </div>
          <div className="border border-twilight/70 bg-void/45 p-6">
            <p className="data text-foil/90">02 · Independent AI/ML Research</p>
            <h4 className="h-sub mt-2 text-starlight">Building new models from first principles</h4>
            <p className="mt-2.5 text-[0.9375rem] leading-[1.7] text-dust">
              Beyond applications, our AI group leads independent research into machine learning
              itself — designing new architectures, studying quantization &amp; LoRA repair, and
              creating models built for truth and reliability.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function DomainBands() {
  const mainDomains = domains.filter((domain) => domain.key !== "ai-ml");
  const aiDomain = domains.find((domain) => domain.key === "ai-ml");

  return (
    <section id="domains" className="border-t border-twilight/70" aria-labelledby="domains-title">
      <div className="container-page pt-[clamp(3.5rem,7vw,6rem)]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="domains-title" className="h-section lg:col-span-6">
            Two main frontiers. One intelligence core.
          </h2>
          <p className="max-w-[54ch] text-[0.9375rem] leading-[1.7] text-dust lg:col-span-6 lg:justify-self-end">
            Space Technology and Science are our primary worlds — while AI &amp; Machine Learning
            both powers every tool inside them and advances original model research of its own.
          </p>
        </div>
      </div>

      <div className="mt-10">
        {mainDomains.map((domain, index) => (
          <MainDomainBand key={domain.key} domain={domain} index={index} />
        ))}
        {aiDomain ? <AiCoreBand domain={aiDomain} /> : null}
      </div>
    </section>
  );
}
