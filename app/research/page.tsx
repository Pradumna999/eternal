import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/seo/faq-section";
import { PageHeader } from "@/components/site/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { proposedInitiatives } from "@/content/governance";
import { publicationsAll, teamAll } from "@/lib/content";
import { formatDate } from "@/lib/format";
import {
  breadcrumbJsonLd,
  BROAD_DISCOVERY_KEYWORDS,
  SITE_LAST_UPDATED,
  socialMetadata,
  type FaqItem,
} from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Independent AI, Space & Materials Research — Eternal Labs",
  },
  description:
    "Explore independent research by Pradumna Singh and Eternal Labs across AI quantization, LoRA repair, orbital triage, and materials science. Join today.",
  keywords: [
    ...BROAD_DISCOVERY_KEYWORDS,
    "Eternal Labs research",
    "Pradumna Singh research",
    "independent AI research",
    "quantization and LoRA study",
    "space astronomy papers",
    "materials discovery research",
  ],
  alternates: { canonical: "/research" },
  ...socialMetadata({
    title: "Independent AI, Space & Materials Research — Eternal Labs",
    description: "Papers, preprints, and research notes from Eternal Labs.",
    path: "/research",
  }),
};

const researchFaqs: readonly FaqItem[] = [
  {
    question: "Can science students publish research at Eternal Labs?",
    answer:
      "Yes. Science students and researchers can conduct guided or independent studies in physics, mathematics, astronomy, materials discovery, or AI, publish notes and preprints, and receive full visible authorship.",
  },
  {
    question: "Where can I read Eternal Labs' current LoRA quantization study?",
    answer:
      "Full methodology, findings across 14,263 PopQA questions, and open limitations are documented on the Does LoRA repair what quantization breaks? project page while the manuscript is prepared for review.",
  },
];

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
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/research#webpage"),
    name: "Independent AI, Space & Materials Research — Eternal Labs",
    description:
      "Explore independent research by Pradumna Singh and Eternal Labs across AI quantization, LoRA repair, orbital triage, and materials science.",
    url: absoluteUrl("/research"),
    dateModified: SITE_LAST_UPDATED,
    inLanguage: "en-GB",
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#organization") },
    publisher: { "@id": absoluteUrl("/#organization") },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl("/opengraph-image"),
      width: 1200,
      height: 630,
    },
  };
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Research", path: "/research" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHeader
        title="Independent science, unafraid of hard questions."
        lede="Real discovery should not belong solely to giant institutions. Here we foster independent research in AI, Science, and Space — and as our manuscripts survive review, every author and collaborator will be credited here."
        aside={
          <div className="space-y-2">
            <p>
              Active research — including our LoRA quantization-repair study and orbital triage work
              — is already live on our project pages.
            </p>
            <p className="data">
              Last updated: <time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
            </p>
          </div>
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
              <>
                <Link href="/projects" className="link text-[0.9375rem]">
                  Explore live research projects
                </Link>
                <Link href="/careers" className="link text-[0.9375rem]">
                  Co-author with us
                </Link>
              </>
            }
          >
            Our first manuscripts are currently in preparation. Explore our live research projects
            or join us as a co-author to help bring them across the finish line.
          </EmptyState>
        )}
      </section>

      <section className="section border-t border-twilight/70 bg-deep/40" aria-labelledby="proposed">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="data text-foil/95 uppercase">Proposed Initiative</p>
              <h2 id="proposed" className="h-section mt-3 max-w-[16ch]">
                On the table, not yet opened.
              </h2>
            </div>
            <p className="max-w-[52ch] text-[0.9375rem] leading-[1.7] text-dust lg:col-span-6 lg:justify-self-end">
              Ideas under consideration. A proposed initiative is not an active project and has no
              team, data, code or results to report.
            </p>
          </div>
          <div className="mt-10 grid gap-8">
            {proposedInitiatives.map((initiative) => (
              <article key={initiative.slug} className="border-t border-twilight/70 pt-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="h-sub text-starlight">{initiative.title}</h3>
                  <p className="data text-dust">{initiative.status}</p>
                </div>
                <p className="mt-4 max-w-[64ch] text-[1.0625rem] leading-[1.72] text-starlight/85">
                  {initiative.summary}
                </p>
                <ul className="bull-list mt-6 grid gap-x-10 lg:grid-cols-2">
                  {initiative.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link
                  href={`/projects/${initiative.slug}`}
                  className="link mt-5 inline-block text-[0.9375rem]"
                >
                  Read the full proposal &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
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
      <FaqSection
        id="research-faq"
        heading="Research & publishing FAQ."
        items={researchFaqs}
        surface="plain"
      />
    </>
  );
}
