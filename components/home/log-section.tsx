import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate, sortByDateDesc } from "@/lib/format";
import { logEntries } from "@/lib/content";

export function LogSection() {
  const entries = sortByDateDesc(logEntries);

  return (
    <section className="section border-t border-twilight/70" aria-labelledby="log-title">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="log-title" className="h-section">
              The log
            </h2>
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">
              Milestones, papers, events and recognition, kept in the order they happened. It is
              short because the lab is new, not because work is hidden.
            </p>
          </div>

          <div className="lg:col-span-8">
            {entries.length > 0 ? (
              <div className="timeline">
                {entries.map((entry) => (
                  <article key={`${entry.date}-${entry.title}`} className="timeline__item">
                    <p className="data">{formatDate(entry.date)}</p>
                    <h3 className="mt-1 text-[1.0625rem] font-semibold tracking-[-0.008em]">
                      {entry.title}
                    </h3>
                    <p className="mt-2 max-w-[56ch] text-[0.9375rem] leading-relaxed text-dust">
                      {entry.description}
                    </p>
                    {entry.link ? (
                      <a href={entry.link} className="link mt-2 inline-block text-[0.9375rem]">
                        Read more
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : (
              <EmptyState
                action={
                  <Link href="/projects" className="link text-[0.9375rem]">
                    See what is being built
                  </Link>
                }
              >
                The log opens with our first project.
              </EmptyState>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
