import type { Metadata } from "next";
import Link from "next/link";
import { CommunitySection } from "@/components/home/community-section";
import { DomainBands } from "@/components/home/domain-bands";
import { Hero } from "@/components/home/hero";
import { JoinSection } from "@/components/home/join-section";
import { LogSection } from "@/components/home/log-section";
import { MissionSection } from "@/components/home/mission-section";
import { ProjectsPreview } from "@/components/home/projects-preview";
import { QuotesSection } from "@/components/home/quotes-section";
import { TeamSection } from "@/components/home/team-section";
import { VisionSection } from "@/components/home/vision-section";
import { AscentScroll } from "@/components/scroll/ascent-scroll";
import { FaqSection } from "@/components/seo/faq-section";
import { Sky } from "@/components/sky/sky";
import { site } from "@/content/site";
import {
  founderEntity,
  organizationEntity,
  SITE_LAST_UPDATED,
  type FaqItem,
} from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Space, Science & AI Research Lab for Youth — Eternal Labs",
  },
  description:
    "Eternal Labs, founded by Pradumna Singh, advances Space, Materials Discovery, and AI with young innovators worldwide. Explore Astral or join our team today.",
  alternates: { canonical: "/" },
  keywords: [
    "Eternal Labs",
    "Pradumna Singh",
    "space technology research lab",
    "Astral satellite conjunction screening",
    "LoRA quantization repair",
    "Kepler and Hubble astronomy",
    "Martian terrain analysis",
    "materials discovery research tools",
    "independent AI research",
    "student research collaboration",
  ],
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
      "Eternal Labs has published three flagship initiatives: Astral (neural-physics orbital conjunction screening), Does LoRA repair what quantization breaks? (a 14,263-question per-fact LLM compression study), and Chronos (bitemporal satellite change detection separating construction from clouds and seasons).",
  },
  {
    question: "Who can join Eternal Labs and how are projects assigned?",
    answer:
      "Everyone is welcome — including school students, fresher college students (across Science, Commerce, and Arts & Humanities), graduates, working professionals, and independent innovators. Core projects are directed by our Core Team, and contributors are assigned structured roles matched to their titles with full visible attribution.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organizationEntity(false),
    founderEntity(false),
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: site.name,
      url: absoluteUrl("/"),
      description: site.description,
      publisher: { "@id": absoluteUrl("/#organization") },
      inLanguage: "en-GB",
    },
  ],
};

export default function HomePage() {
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
        <VisionSection />
      </div>
      <MissionSection />
      <QuotesSection />
      <DomainBands />
      <ProjectsPreview />
      <LogSection />
      <CommunitySection />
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
              , an independent builder, problem solver, and researcher dedicated to building
              meaningful technology and giving young innovative minds a real platform to collaborate.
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
              , and{" "}
              <Link href="/projects/chronos" className="link">
                Chronos Earth-observation change detection
              </Link>
              , alongside cosmic data exploration and open scientific tooling.{" "}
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
      <JoinSection />
    </>
  );
}
