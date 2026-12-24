import type { Metadata } from "next";
import Link from "next/link";
import { OpenSourceSection } from "@/components/governance/open-source-section";
import { OperatingModel } from "@/components/governance/operating-model";
import { QuotesSection } from "@/components/home/quotes-section";
import { FaqSection } from "@/components/seo/faq-section";
import { PageHeader } from "@/components/site/page-header";
import { site } from "@/content/site";
import {
  breadcrumbJsonLd,
  BROAD_DISCOVERY_KEYWORDS,
  ETERNAL_GITHUB_REPO_URL,
  FOUNDER_GITHUB_URL,
  FOUNDER_LINKEDIN_URL,
  founderEntity,
  organizationEntity,
  SITE_LAST_UPDATED,
  socialMetadata,
  type FaqItem,
} from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "About Eternal Labs & Founder Pradumna Singh — Mission",
  },
  description:
    "Discover Eternal Labs, founded by independent researcher Pradumna Singh to build Space, Materials, and AI tech with young minds. Read our principles today.",
  keywords: [
    ...BROAD_DISCOVERY_KEYWORDS,
    "About Eternal Labs",
    "Pradumna Singh founder",
    "Pradumna Singh independent researcher",
    "Astral satellite triage",
    "quantization and LoRA study",
    "next generation science collaboration",
    "infinite universe vision",
  ],
  alternates: { canonical: "/about" },
  ...socialMetadata({
    title: "About Eternal Labs & Founder Pradumna Singh",
    description: "Our vision, commitments, and founder Pradumna Singh's mission for humanity.",
    path: "/about",
  }),
};

const aboutFaqs: readonly FaqItem[] = [
  {
    question: "Why did Pradumna Singh create Eternal Labs?",
    answer:
      "Pradumna Singh founded Eternal Labs after building Astral and conducting empirical LLM quantization research as an independent builder. His goal is to create enduring technology in Space, Science, and AI while offering a structured collaborative home where young innovative minds do not have to build alone.",
  },
  {
    question: "How does Eternal Labs structure its projects and credit?",
    answer:
      "Projects and research directions are decided by the Core Team. Contributors apply, are assessed against project needs and capacity, and receive an assigned project and role. Every contributor — whether in Science, Engineering, Commerce, Arts, or Humanities — receives visible credit on public releases and papers. All roles are currently unpaid and voluntary.",
  },
  {
    question: "Is Eternal Labs open source?",
    answer:
      "Eternal Labs intends to release completed products and eligible research outputs as open-source resources. Today, the website source is public on GitHub under Apache-2.0. Astral, Chronos and the LoRA Repair study do not yet have public repositories, licences or releases.",
  },
];

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": absoluteUrl("/about#webpage"),
        name: "About Eternal Labs & Founder Pradumna Singh",
        description:
          "Discover Eternal Labs, founded by independent researcher Pradumna Singh to build Space, Materials, and AI technology with young minds.",
        url: absoluteUrl("/about"),
        dateModified: SITE_LAST_UPDATED,
        inLanguage: "en-GB",
        isPartOf: { "@id": absoluteUrl("/#website") },
        mainEntity: { "@id": absoluteUrl("/#organization") },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
        },
      },
      organizationEntity(false),
      founderEntity(false),
    ],
  };
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHeader
        title="Built for humanity's future. Driven by the next generation."
        lede={site.visionBody}
        aside={
          <div className="space-y-2">
            <p>{site.statusLine}</p>
            <p className="data">
              Last updated: <time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
            </p>
          </div>
        }
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]" aria-labelledby="vision">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="vision" className="h-section lg:col-span-4">
            {site.parentModelHeading}
          </h2>
          <div className="space-y-6 lg:col-span-8">
            <p className="max-w-[60ch] text-[1.0625rem] leading-[1.72] text-starlight/85">
              {site.parentModelBody}
            </p>
            <p className="max-w-[60ch] text-[0.9375rem] leading-[1.72] text-dust">
              {site.nextGenBody}
            </p>
          </div>
        </div>
      </section>

      <section
        className="section border-t border-twilight/70 bg-deep/40"
        aria-labelledby="founder-profile"
      >
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="data text-foil/95 uppercase">Founder &amp; Builder</p>
            <h2 id="founder-profile" className="h-section mt-3">
              Pradumna Singh
            </h2>
          </div>
          <div className="space-y-5 lg:col-span-8">
            <p className="max-w-[62ch] text-[1.0625rem] leading-[1.72] text-starlight/85">
              Eternal Labs was founded by <strong>Pradumna Singh</strong>, an independent builder,
              problem solver, and researcher working across Space Technology, Science, and
              Artificial Intelligence.
            </p>
            <p className="max-w-[62ch] text-[0.9375rem] leading-[1.72] text-dust">
              Before inviting collaborators, Pradumna Singh built{" "}
              <Link href="/projects/astral" className="link">
                Astral
              </Link>{" "}
              — a hybrid neural-physics triage pipeline for satellite conjunction screening — and
              conducted a 14,263-question empirical study on{" "}
              <Link href="/projects/lora-repair" className="link">
                whether LoRA repairs what quantization breaks in language models
              </Link>
              , alongside leading{" "}
              <Link href="/projects/chronos" className="link">
                Chronos
              </Link>
              . Eternal Labs extends that same build-first ethos into an open platform where young
              innovative minds can collaborate, publish, and deploy solutions together.
            </p>
            <div className="flex flex-wrap gap-6 pt-1 text-[0.9375rem]">
              <Link href="/team#pradumna" className="link">
                Founder profile &rarr;
              </Link>
              <a
                href={FOUNDER_GITHUB_URL}
                className="link"
                rel="me noopener noreferrer"
              >
                GitHub (@Pradumna999)
              </a>
              <a
                href={FOUNDER_LINKEDIN_URL}
                className="link"
                rel="me noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href={ETERNAL_GITHUB_REPO_URL}
                className="link"
                rel="noopener noreferrer"
              >
                Eternal Labs Repository
              </a>
            </div>
          </div>
        </div>
      </section>

      <QuotesSection />

      <section className="section border-t border-twilight/70 bg-deep/55" aria-labelledby="mission">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 id="mission" className="h-section lg:col-span-4">
              {site.missionHeading}
            </h2>
            <div className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
              {site.commitments.map((commitment) => (
                <div key={commitment.title} className="border-t border-twilight/70 py-6">
                  <h3 className="h-sub">{commitment.title}</h3>
                  <p className="mt-2 max-w-[42ch] text-[0.9375rem] leading-[1.7] text-dust">
                    {commitment.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <OperatingModel id="operating-model" />
      <OpenSourceSection id="about-open-source" />

      <section className="section container-page" aria-labelledby="principles">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="principles" className="h-section">
              Principles
            </h2>
            <p className="mt-4 max-w-[32ch] text-[0.9375rem] leading-[1.7] text-dust">
              The vows that keep Eternal Labs warm, fearless, honest, and worthy of the minds who
              join it.
            </p>
          </div>
          <dl className="lg:col-span-8">
            {site.principles.map((principle) => (
              <div key={principle.title} className="border-t border-twilight/70 py-6">
                <dt className="h-sub">{principle.title}</dt>
                <dd className="mt-2 max-w-[56ch] text-[0.9375rem] leading-[1.7] text-dust">
                  {principle.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FaqSection
        id="about-faq"
        heading="About Eternal Labs FAQ."
        items={aboutFaqs}
        surface="plain"
      />

      <section className="section--tight border-t border-twilight/70 bg-deep/55">
        <div className="container-page flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[52ch] font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.25] tracking-[-0.015em]">
            {site.statusLine}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/careers" className="btn btn--primary">
              Join the mission
            </Link>
            <Link href="/community" className="btn btn--quiet">
              Enter the community
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
