import { site } from "@/content/site";

export function QuotesSection() {
  const [featured, ...rest] = site.quotes;

  return (
    <section
      className="section border-t border-twilight/70 bg-deep/45"
      aria-labelledby="wisdom-title"
    >
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="data text-foil/95 uppercase">Lineage of Inquiry</p>
            <h2 id="wisdom-title" className="h-section mt-3 max-w-[14ch]">
              Standing on the shoulders of those who questioned first.
            </h2>
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">
              Science and philosophy have always belonged to the restless curious — especially the
              young minds bold enough to ask why.
            </p>
          </div>

          <div className="lg:col-span-8">
            {featured ? (
              <figure className="border-t border-foil/50 pt-7 pb-9">
                <blockquote className="font-display text-[clamp(1.65rem,2.9vw,2.35rem)] leading-[1.22] tracking-[-0.018em] text-starlight">
                  &ldquo;{featured.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-[0.9375rem] font-semibold text-foil">
                    {featured.author}
                  </span>
                  <span className="data text-[0.78rem] text-dust">{featured.context}</span>
                </figcaption>
              </figure>
            ) : null}

            <div className="grid gap-x-10 sm:grid-cols-2">
              {rest.map((item) => (
                <figure key={item.author} className="border-t border-twilight/70 py-6">
                  <blockquote className="font-display text-[1.25rem] leading-[1.35] tracking-[-0.012em] text-starlight/90">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="text-[0.875rem] font-semibold text-starlight/90">
                      {item.author}
                    </span>
                    <span className="data text-[0.75rem] text-dust">{item.context}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
