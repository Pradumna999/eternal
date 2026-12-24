import type { Metadata } from "next";
import Link from "next/link";
import { ContributionsNote } from "@/components/governance/contributions-note";
import { ContributorJourney } from "@/components/governance/contributor-journey";
import { OpenSourceSection } from "@/components/governance/open-source-section";
import { OperatingModel } from "@/components/governance/operating-model";
import { CommunitySection } from "@/components/home/community-section";
import { DomainBands } from "@/components/home/domain-bands";
import { FindYourPlace } from "@/components/home/find-your-place";
import { Hero } from "@/components/home/hero";
import { JoinSection } from "@/components/home/join-section";
import { LogSection } from "@/components/home/log-section";
import { MissionSection } from "@/components/home/mission-section";
import { ProjectsPreview } from "@/components/home/projects-preview";
import { QuotesSection } from "@/components/home/quotes-section";
import { ResearchDemos, type DemoItem } from "@/components/home/research-demos";
import { StayConnected } from "@/components/home/stay-connected";
import { TeamSection } from "@/components/home/team-section";
import { VisionSection } from "@/components/home/vision-section";
import { AscentScroll } from "@/components/scroll/ascent-scroll";
import { FaqSection } from "@/components/seo/faq-section";
import { Sky } from "@/components/sky/sky";
import { site } from "@/content/site";
import { projectsVisible } from "@/lib/content";
import { statusLabels } from "@/lib/content/status";
import {
  founderEntity,
  GLOBAL_SEO_KEYWORDS,
  organizationEntity,
  SITE_LAST_UPDATED,
  socialMetadata,
  websiteEntity,
  type FaqItem,
} from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Space, Science & AI Research Lab for Youth — Eternal Labs",
  },
  description:
    "Eternal Labs, founded by Pradumna Singh, advances Space, Materials Discovery, and AI with young innovators worldwide. Explore Astral, Chronos and LoRA research, or apply today.",
  alternates: { canonical: "/" },
  keywords: [...GLOBAL_SEO_KEYWORDS, "infinite cosmos research", "eternal future of humanity"],
  ...socialMetadata({
    title: "Space, Science & AI Research Lab for Youth — Eternal Labs",
    description:
      "Eternal Labs, founded by Pradumna Singh, advances Space, Materials Discovery, and AI with young innovators worldwide. Explore Astral, Chronos and LoRA research, or apply today.",
    path: "/",
  }),
};

const homeFaqs: readonly FaqItem[] = [
  {
    question: "What is Eternal Labs?",
    answer:
      "Eternal Labs is an independent research organization and collaborative platform founded by Pradumna Singh. It unites young innovative minds — alongside graduates, professionals, and independent researchers — to build software, scientific tools, and original AI models across Space Technology and Science & Materials Discovery.",
  },
  {
    question: "Who is Pradumna Singh, the founder of Eternal Labs?",
    answer:
      "Pradumna Singh is an independent builder, problem solver, and researcher who founded Eternal Labs. He built Astral (a hybrid neural-physics satellite close-approach triage system), led empirical research on whether LoRA repairs LLM quantization damage, and directs Chronos for Earth-observation change detection.",
  },
  {
    question: "What projects has Eternal Labs built so far?",
    answer:
      "Eternal Labs has published three flagship initiatives: Astral (neural-physics orbital conjunction screening), Does LoRA repair what quantization breaks? (a 14,263-question per-fact LLM compression study), and Chronos (bitemporal satellite change detection separating construction from clouds and seasons). A fourth direction, Amorphous & Glassy Material MLIPs, is published as a proposal only and is not active.",
  },
  {
    question: "Who can join Eternal Labs and how are projects assigned?",
    answer:
      "Everyone is welcome — including school students, fresher college students (across Science, Commerce, and Arts & Humanities), graduates, working professionals, and independent innovators. Projects and research directions are decided by our Core Team. The Core Team reviews applications and assigns roles based on skills, interests, experience, learning goals and current project needs; applying does not guarantee selection or a particular role. All roles are currently unpaid and voluntary.",
  },
  {
    question: "Is Eternal Labs open source?",
    answer:
      "Eternal Labs intends to release completed products, tools and eligible research outputs as open-source resources. Today, the website source is public on GitHub under the Apache License 2.0. Astral, Chronos and the LoRA Repair study do not yet have public repositories, licences or releases, and are not described as open source until they do.",
  },
];

const demoOrder = ["astral", "chronos", "lora-repair", "amorphous-glassy-mlips"] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organizationEntity(false),
    founderEntity(false),
    websiteEntity(false),
    {
      "@type": "WebPage",
      "@id": absoluteUrl("/#webpage"),
      url: absoluteUrl("/"),
      name: "Space, Science & AI Research Lab for Youth — Eternal Labs",
      description: site.description,
      dateModified: SITE_LAST_UPDATED,
      inLanguage: "en-GB",
      isPartOf: { "@id": absoluteUrl("/#website") },
      about: { "@id": absoluteUrl("/#organization") },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
      },
      mainEntity: {
        "@type": "ItemList",
        name: "Eternal Labs research projects",
        numberOfItems: projectsVisible.length,
        itemListElement: projectsVisible.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: absoluteUrl(`/projects/${project.slug}`),
        })),
      },
    },
  ],
};

export default function HomePage() {
  const demos: DemoItem[] = demoOrder.flatMap((slug) => {
    const project = projectsVisible.find((candidate) => candidate.slug === slug);
    if (!project || !project.visual) return [];
    return [
      {
        slug: project.slug,
        title: project.title,
        summary: project.summary,
        kind: project.visual,
        status: statusLabels[project.status],
        href: `/projects/${project.slug}`,
      },
    ];
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Sky />
      <AscentScroll />
      <div data-ascent-zone>
        <Hero />
      </div>
      <ProjectsPreview />
      {demos.length > 0 ? <ResearchDemos demos={demos} /> : null}
      <FindYourPlace />
      <VisionSection />
      <MissionSection />
      <QuotesSection />
      <DomainBands />
      <OperatingModel id="how-we-build" />
      <ContributorJourney id="contributor-journey" />
      <OpenSourceSection id="open-source" />
      <LogSection />
      <CommunitySection />
      <StayConnected />
      <TeamSection />

      {/* Direct-answer summary & structured FAQs for AI search and visitors */}
      <section className="section--tight border-t border-twilight/70" aria-labelledby="overview-title">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="data text-foil/95 uppercase">At a glance</p>
            <h2 id="overview-title" className="h-section mt-3 max-w-[14ch]">
              About Eternal Labs &amp; its founder.
            </h2>
            <p className="data mt-4">
              Updated <time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
            </p>
          </div>
          <div className="space-y-4 lg:col-span-8">
            <p className="max-w-[64ch] text-[1.0625rem] leading-[1.72] text-starlight/85">
              <strong>Eternal Labs</strong> is an independent Space, Science, and AI research
              organization founded by{" "}
              <Link href="/team#pradumna" className="link">
                Pradumna Singh
              </Link>
              . Inspired by the infinite cosmos and humanity&apos;s enduring quest toward eternity
              beyond a single world, Eternal Labs builds foundational technology in space
              exploration, materials discovery, and artificial intelligence while giving young
              innovative minds a real platform to collaborate.
            </p>
            <p className="max-w-[64ch] text-[0.9375rem] leading-[1.72] text-dust">
              Our existing work spans{" "}
              <Link href="/projects/astral" className="link">
                Astral orbital conjunction screening
              </Link>
              ,{" "}
              <Link href="/projects/lora-repair" className="link">
                per-fact LLM quantization &amp; LoRA repair research
              </Link>
              ,{" "}
              <Link href="/projects/chronos" className="link">
                Chronos Earth-observation change detection
              </Link>
              , and a proposed{" "}
              <Link href="/projects/amorphous-glassy-mlips" className="link">
                amorphous and glassy materials MLIPs
              </Link>{" "}
              direction, alongside cosmic data exploration and open scientific tooling.{" "}
              <Link href="/careers" className="link">
                Explore open roles
              </Link>{" "}
              or{" "}
              <Link href="/about" className="link">
                read the full vision
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <FaqSection
        id="home-faq"
        eyebrow="Common Questions"
        heading="Questions about Eternal Labs."
        intro="Direct answers about our mission, founder Pradumna Singh, active projects, and how young innovators collaborate."
        items={homeFaqs}
        surface="plain"
      />
      <ContributionsNote id="home-contributions" />
      <JoinSection />
    </>
  );
}
