import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { JoinTile, LeadMember, MemberTile } from "@/components/team/team-blocks";
import { leadTeam, teamGroups } from "@/lib/content";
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
} from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Pradumna Singh & Eternal Labs Founding Team — Builders",
  },
  description:
    "Meet founder Pradumna Singh (GitHub Pradumna999) and the Eternal Labs team — building Astral, LoRA quantization research, and Space, Science, and AI tools.",
  keywords: [
    ...BROAD_DISCOVERY_KEYWORDS,
    "Pradumna Singh Eternal Labs",
    "Pradumna Singh GitHub",
    "Pradumna Singh LinkedIn",
    "Eternal Labs team",
    "Astral satellite triage creator",
    "LoRA quantization repair researcher",
    "Chronos Earth observation",
    "independent builder Space Science AI",
  ],
  alternates: { canonical: "/team" },
  ...socialMetadata({
    type: "profile",
    title: "Pradumna Singh & Eternal Labs Founding Team",
    description:
      "Meet founder Pradumna Singh and the collaborators building Space, Science, and AI at Eternal Labs.",
    path: "/team",
  }),
};

export default function TeamPage() {
  const leads = leadTeam;
  const otherGroups = teamGroups.filter(
    (group) => group.key !== "founders" && group.members.length > 0,
  );

  const entityGraphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": absoluteUrl("/team#profilepage"),
        name: "Pradumna Singh & Eternal Labs Founding Team",
        description:
          "Meet founder Pradumna Singh (GitHub Pradumna999) and the Eternal Labs team building Astral, LoRA quantization research, and Space, Science, and AI tools.",
        dateModified: SITE_LAST_UPDATED,
        url: absoluteUrl("/team"),
        inLanguage: "en-GB",
        isPartOf: { "@id": absoluteUrl("/#website") },
        mainEntity: { "@id": absoluteUrl("/team#pradumna") },
        about: { "@id": absoluteUrl("/#organization") },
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
    { name: "Team", path: "/team" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(entityGraphJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHeader
        title="Structured around purpose. Built by the next generation."
        lede="Core projects at Eternal Labs are defined by our Core Team, and contributors step into dedicated roles matched to their titles — uniting young students, researchers, working professionals, and independent innovators with visible authorship."
        aside={
          <div className="space-y-2">
            <p>
              Every discipline matters: from physicists, aerospace and AI engineers to analysts,
              testers, commerce strategists, community builders, and creative minds.
            </p>
            <p className="data">
              Last updated: <time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
            </p>
          </div>
        }
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]" aria-labelledby="founders">
        <h2 id="founders" className="h-section mb-8">
          Founding leadership
        </h2>

        {leads.length > 0 ? (
          <div
            className={
              leads.length > 1
                ? "grid gap-12 border-t border-twilight/70 pt-9 sm:grid-cols-2"
                : "border-t border-twilight/70 pt-9"
            }
          >
            {leads.map((member) => (
              <section key={member.slug} id={member.slug} className="scroll-mt-32">
                <LeadMember member={member} />
              </section>
            ))}
          </div>
        ) : (
          <p className="border-t border-twilight/70 pt-9 font-display text-[1.4rem] leading-snug text-starlight/85">
            The founding team is forming. Names appear here as they join, not before.
          </p>
        )}

        <div className="mt-10 border-t border-twilight/60 pt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="h-sub text-starlight">Selected foundational work by Pradumna Singh</h3>
            <div className="flex flex-wrap gap-5 text-[0.875rem]">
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
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            <li className="border border-twilight/75 bg-deep/45 p-4">
              <p className="data text-foil/90">Space &amp; Neural Physics</p>
              <Link href="/projects/astral" className="link mt-1 inline-block font-semibold">
                Astral Conjunction Screening
              </Link>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-dust">
                Hybrid SGP4 + neural triage ranking dangerous satellite close approaches first.
              </p>
            </li>
            <li className="border border-twilight/75 bg-deep/45 p-4">
              <p className="data text-foil/90">AI &amp; Model Reliability</p>
              <Link href="/projects/lora-repair" className="link mt-1 inline-block font-semibold">
                Quantization &amp; LoRA Repair Study
              </Link>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-dust">
                14,263-fact empirical audit measuring factual damage under 3- and 4-bit compression.
              </p>
            </li>
            <li className="border border-twilight/75 bg-deep/45 p-4">
              <p className="data text-foil/90">Earth Observation</p>
              <Link href="/projects/chronos" className="link mt-1 inline-block font-semibold">
                Chronos Satellite Vision
              </Link>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-dust">
                Bitemporal change detection separating real construction from clouds and seasons.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {otherGroups.length > 0 ? (
        <section className="section container-page" aria-labelledby="everyone">
          <h2 id="everyone" className="h-section mb-8">
            Everyone else
          </h2>
          <div className="grid gap-12">
            {otherGroups.map((group) => (
              <div key={group.key}>
                <h3 className="meta mb-4 text-starlight/80">{group.label}</h3>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {group.members.map((member) => (
                    <div key={member.slug} id={member.slug} className="scroll-mt-32">
                      <MemberTile member={member} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="container-page pt-[clamp(1rem,3vw,2rem)]" aria-labelledby="forming">
          <h2 id="forming" className="h-section mb-6">
            Waiting for its co-builders
          </h2>
          <p className="max-w-[58ch] border-t border-twilight/70 pt-6 text-[0.9375rem] leading-[1.7] text-dust">
            We welcome contributors from high school, college, industry, and independent research —
            including CTOs, Project Heads, AI/ML &amp; Aerospace Engineers, Science &amp; Materials
            Researchers, Full Stack Developers, Analysts, Testers, Community &amp; Event Leads, and
            Social Media, Commerce, and Arts/Humanities contributors.
          </p>
        </section>
      )}

      <section className="section--tight border-t border-twilight/70 bg-deep/55">
        <div className="container-page grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-1">
            <h2 className="h-section max-w-[14ch]">Build with us</h2>
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">
              Meet remarkable minds from around the world, sharpen your craft on real problems, and
              help lift humanity toward a grander future.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/careers" className="link text-[0.9375rem]">
                Open positions
              </Link>
              <Link href="/contact" className="link text-[0.9375rem]">
                Introduce yourself
              </Link>
            </div>
          </div>
          <JoinTile className="sm:col-span-1" />
        </div>
      </section>
    </>
  );
}
