import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { publicationsAll, teamAll } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Publications, preprints and research notes from Eternal Labs. Nothing has been published yet; the record is kept here when it exists.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: "Research — Eternal Labs",
    description: "Papers, preprints and notes from the lab.",
    url: "/research",
  },
};

const kinds = [
  {
    title: "Papers",
    body: "Peer-reviewed work, with the venue and a link to the version of record.",
  },
  {
    title: "Preprints",
    body: "Work that is public before review, posted with the caveat that it has not been reviewed.",
  },
  {
    title: "Research notes",
    body: "Short, dated notes on something we learned, including the things that did not work.",
  },
];

function authorName(author: { memberSlug?: string; name?: string }): {
  label: string;
  slug?: string;
} {
  if (author.name) return { label: author.name, slug: author.memberSlug };
  const member = teamAll.find((candidate) => candidate.slug === author.memberSlug);
  return { label: member?.name ?? author.memberSlug ?? "Unknown", slug: author.memberSlug };
}

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        title="Research"
        lede="Papers, preprints and research notes. This page is empty because nothing has been published yet, and we are not going to invent a publication to fill it."
        aside={
          <p>
            Work in progress is visible on the project pages instead, with its status attached.
          </p>
        }
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]" aria-labelledby="publications">
        <h2 id="publications" className="h-section mb-8">
          The record
        </h2>

        {publicationsAll.length > 0 ? (
          <ol className="border-t border-twilight/70">
            {publicationsAll.map((publication) => (
              <li key={publication.slug} className="border-b border-twilight/60 py-7">
                <p className="data">
                  {formatDate(publication.date)} · {publication.venue}
                </p>
                <h3 className="mt-2 font-display text-[1.5rem] leading-[1.15] tracking-[-0.015em]">
                  {publication.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] text-dust">
                  {publication.authors.map((author) => authorName(author).label).join(", ")}
                </p>
                <p className="mt-3 max-w-[64ch] text-[0.9375rem] leading-[1.7] text-dust">
                  {publication.abstract}
                </p>
                {publication.links ? (
                  <p className="mt-3 flex flex-wrap gap-4 text-[0.9375rem]">
                    {Object.entries(publication.links).map(([key, href]) =>
                      href ? (
                        <a key={key} href={href} className="link" rel="noreferrer noopener">
                          {key}
                        </a>
                      ) : null,
                    )}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        ) : (
          <EmptyState
            action={
              <Link href="/projects" className="link text-[0.9375rem]">
                See the projects
              </Link>
            }
          >
            The first paper will appear here when it survives review. Until then, the work is on the
            project pages with its limitations attached.
          </EmptyState>
        )}
      </section>

      <section className="section border-t border-twilight/70 bg-deep/55" aria-labelledby="kinds">
        <div className="container-page">
          <h2 id="kinds" className="h-section mb-8">
            What gets listed
          </h2>
          <dl className="grid gap-x-10 border-t border-twilight/70 sm:grid-cols-3">
            {kinds.map((kind) => (
              <div key={kind.title} className="border-b border-twilight/60 py-6 sm:border-b-0">
                <dt className="h-sub">{kind.title}</dt>
                <dd className="mt-2 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">
                  {kind.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
