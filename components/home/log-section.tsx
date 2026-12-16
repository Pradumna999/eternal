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
              The living log
            </h2>
            <p className="mt-4 max-w-[36ch] text-[0.9375rem] leading-[1.7] text-dust">
              Every breakthrough, paper, launch, and shared victory in the order it happened — an
              honest chronicle of a team building from day one.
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
                  <Link href="/careers" className="link text-[0.9375rem]">
                    Help write the first chapter
                  </Link>
                }
              >
                Our first public milestones are already underway in Projects. Join us to co-author
                what comes next.
              </EmptyState>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
