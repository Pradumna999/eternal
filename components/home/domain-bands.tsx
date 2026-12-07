import Link from "next/link";
import { DomainIllustration } from "@/components/domains/illustrations";
import { domains, type DomainEntry } from "@/content/domains";

function DomainCopy({ domain, compact = false }: { domain: DomainEntry; compact?: boolean }) {
  return (
    <div>
      <h3 className={compact ? "h-section text-[clamp(1.6rem,2.6vw,2.2rem)]" : "h-section"}>
        {domain.name}
      </h3>
      <p className="mt-4 max-w-[38ch] font-display text-[1.25rem] leading-[1.3] tracking-[-0.012em] text-starlight/90">
        {domain.tagline}
      </p>
      <p className="mt-5 max-w-[46ch] text-[0.9375rem] leading-[1.7] text-dust">{domain.summary}</p>
      <Link href={`/${domain.path}`} className="link mt-6 inline-block text-[0.9375rem]">
        Explore {domain.name}
      </Link>
    </div>
  );
}

function DomainBand({ domain, index }: { domain: DomainEntry; index: number }) {
  const primary = domain.emphasis === "primary";
  const padding = primary
    ? "py-[clamp(4.5rem,9vw,8rem)]"
    : "py-[clamp(3.25rem,6vw,5rem)]";

  if (index >= 2) {
    return (
      <article className="domain-band">
        <div className={`container-page ${padding}`}>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:order-2 lg:col-span-7">
              <DomainIllustration name={domain.illustration} />
            </div>
            <div className="lg:order-1 lg:col-span-5">
              <DomainCopy domain={domain} compact />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="domain-band">
      <div className={`container-page ${padding}`}>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className={index === 0 ? "lg:col-span-7" : "lg:order-2 lg:col-span-7"}>
            <DomainIllustration name={domain.illustration} />
          </div>
          <div className={index === 0 ? "lg:col-span-5" : "lg:order-1 lg:col-span-5"}>
            <DomainCopy domain={domain} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function DomainBands() {
  return (
    <section id="domains" className="border-t border-twilight/70" aria-labelledby="domains-title">
      <div className="container-page pt-[clamp(3.5rem,7vw,6rem)]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="domains-title" className="h-section lg:col-span-6">
            Where we work.
          </h2>
          <p className="max-w-[52ch] text-[0.9375rem] leading-[1.7] text-dust lg:col-span-6 lg:justify-self-end">
            Space Technology is the centre of the lab. AI and materials are where the methods and
            the next questions come from, and all three share the same standard of evidence.
          </p>
        </div>
      </div>

      <div className="mt-10">
        {domains.map((domain, index) => (
          <DomainBand key={domain.key} domain={domain} index={index} />
        ))}
      </div>
    </section>
  );
}
