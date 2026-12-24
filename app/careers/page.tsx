import type { Metadata } from "next";
import Link from "next/link";
import { ContributionsNote } from "@/components/governance/contributions-note";
import { ContributorJourney } from "@/components/governance/contributor-journey";
import { FaqSection } from "@/components/seo/faq-section";
import { PageHeader } from "@/components/site/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { careersOpen } from "@/lib/content";
import type { CareerRole } from "@/lib/content/schema";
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
    absolute: "Space, Science & AI Careers for Youth — Eternal Labs",
  },
  description:
    "Apply to Eternal Labs across open roles in leadership, AI and ML, Space, science and materials, engineering, analytics, community and student pathways. Join today.",
  keywords: [
    ...BROAD_DISCOVERY_KEYWORDS,
    "Eternal Labs careers",
    "CTO Space AI startup",
    "AI ML Researcher",
    "Aerospace Engineer remote",
    "AI ML Engineer",
    "Full Stack Developer website",
    "Physics Mathematics Quantum Physics student research",
    "Software Engineer",
    "Research Analyst Product Analyst",
    "QA Testers",
    "Materials Researcher",
    "Project Heads",
    "Community Builders Event Host Social Media",
    "School and Fresher College Student Research",
    "Commerce Science Arts Humanities Equal Opportunity",
    "remote tech internships",
    "youth research jobs",
  ],
  alternates: { canonical: "/careers" },
  ...socialMetadata({
    title: "Careers — Eternal Labs",
    description:
      "Built for the next generation of young innovative minds — welcoming school, college, working professionals, and independent innovators across structured roles.",
    path: "/careers",
  }),
};

const operatingPrinciples = [
  {
    headline: "Built for young innovative minds.",
    body: "The next generation carries the imagination to reframe problems older institutions treat as settled. We give young thinkers real responsibility early — not passive observation.",
  },
  {
    headline: "Core Team direction, clear role alignment.",
    body: "Projects and research directions are decided by our Core Team. The Core Team reviews applications, assesses fit against project needs and available capacity, and assigns each accepted contributor a structured role with clear responsibilities.",
  },
  {
    headline: "Every stage of life is welcome.",
    body: "Whether you are in high school, a fresher in college, a graduate scholar, a working professional, or an independent innovator — your commitment and craft define your place here.",
  },
  {
    headline: "Equal opportunity & permanent credit.",
    body: "Science, Engineering, Commerce, Arts, and Humanities each hold essential weight. Every paper, line of code, analysis, and creative contribution carries the names of those who built it.",
  },
];

const studentStreams = [
  {
    stream: "Commerce Students",
    slug: "commerce-students-pathway",
    headline: "Business potential & engineering support",
    body: "Study the real-world commercial and societal potential of Eternal Labs' technologies, conduct market comparisons, and directly assist engineers with planning, documentation, and operations.",
  },
  {
    stream: "Science Students",
    slug: "science-students-pathway",
    headline: "Research, publish & co-build projects",
    body: "Conduct serious research across physics, mathematics, astronomy, materials, or AI within Core Team projects — publish co-authored findings under Eternal Labs, and bring new research questions to the Core Team for review.",
  },
  {
    stream: "Arts & Humanities Students",
    slug: "arts-humanities-students-pathway",
    headline: "Creative ideas, design & human perspective",
    body: "Shape visual design, creative concepts, ethics, and public storytelling — ensuring our scientific breakthroughs speak to human dignity, culture, and imagination.",
  },
];

const trackMeta: {
  key: CareerRole["track"];
  anchor: string;
  headline: string;
  subline: string;
}[] = [
  {
    key: "leadership",
    anchor: "leadership",
    headline: "Executive & Project Leadership",
    subline:
      "Technical architects and Project Heads guiding Core Team initiatives and mentoring cross-disciplinary teams.",
  },
  {
    key: "research",
    anchor: "research",
    headline: "Science & Frontier Research",
    subline:
      "AI/ML Researchers, Materials Researchers, and Science Students & Graduates in Physics, Mathematics, and Quantum Physics.",
  },
  {
    key: "engineering",
    anchor: "engineering",
    headline: "Engineering, Web & Quality Verification",
    subline:
      "Aerospace Engineers, AI/ML Engineers, Full Stack Website Developers, Software Engineers, and Testers turning research into reliable systems.",
  },
  {
    key: "analytics",
    anchor: "analytics",
    headline: "Research & Product Intelligence",
    subline:
      "Research Analysts and Product Analysts connecting scientific literature, market truth, and real user needs.",
  },
  {
    key: "community",
    anchor: "community",
    headline: "Community, Events & Social Media",
    subline:
      "Community Builders, Event Hosts, and our Social Media Head & Team uniting global minds and sharing real milestones.",
  },
  {
    key: "students",
    anchor: "students",
    headline: "School & Fresher College Pathways (Equal Opportunity)",
    subline:
      "Dedicated pathways for Commerce, Science, and Arts & Humanities students stepping into frontier science and engineering early.",
  },
];

function RoleCard({ role }: { role: CareerRole }) {
  return (
    <article key={role.slug} id={role.slug} className="border-t border-twilight/70 py-9">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h4 className="font-display text-[clamp(1.45rem,2.5vw,1.9rem)] leading-[1.15] tracking-[-0.018em] text-starlight">
          {role.title}
        </h4>
        <p className="data text-dust">{role.area}</p>
      </div>

      <p className="data mt-3 flex flex-wrap gap-x-5 gap-y-1 text-dust">
        <span>{role.location}</span>
        <span>{role.commitment}</span>
        <span className="text-foil/90">
          {role.openings === 1 ? "1 opening" : `${role.openings} openings`}
        </span>
      </p>

      {role.backgrounds && role.backgrounds.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Welcoming backgrounds">
          {role.backgrounds.map((bg) => (
            <li
              key={bg}
              className="border border-twilight/80 bg-deep/65 px-2.5 py-1 text-[0.75rem] tracking-[0.01em] text-starlight/85"
            >
              {bg}
            </li>
          ))}
        </ul>
      ) : null}

      <p className="mt-4 max-w-[62ch] text-[1rem] leading-[1.7] text-starlight/85">{role.summary}</p>

      <div className="mt-6 grid gap-8 sm:grid-cols-2">
        <div>
          <h5 className="meta text-starlight/80">Role &amp; Responsibilities</h5>
          <ul className="mt-3 flex flex-col gap-2.5">
            {role.responsibilities.map((item) => (
              <li key={item} className="max-w-[44ch] text-[0.9375rem] leading-[1.65] text-dust">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="meta text-starlight/80">Expectations</h5>
          <ul className="mt-3 flex flex-col gap-2.5">
            {role.requirements.map((item) => (
              <li key={item} className="max-w-[44ch] text-[0.9375rem] leading-[1.65] text-dust">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-6">
        <Link
          href={`/contact?role=${encodeURIComponent(role.title)}`}
          className="link inline-block text-[0.9375rem]"
        >
          Apply for {role.title} &rarr;
        </Link>
        <Link
          href="/projects"
          className="text-[0.875rem] text-dust transition-colors hover:text-starlight"
        >
          Explore Core Team projects
        </Link>
      </div>
    </article>
  );
}

const careersFaqs: readonly FaqItem[] = [
  {
    question: "Who is eligible to apply for roles at Eternal Labs?",
    answer:
      "Everyone is welcome — including high school students, fresher college students (across Science, Commerce, and Arts & Humanities), university graduates, working professionals, and independent innovators worldwide.",
  },
  {
    question: "How are projects and responsibilities assigned?",
    answer:
      "Projects and research directions are decided by our Core Team. The Core Team reviews applications and assigns contributors to structured roles based on skills, interests, experience, learning goals, project needs and available capacity. Applying does not guarantee selection or a particular role.",
  },
  {
    question: "Are Eternal Labs roles paid?",
    answer:
      "No. All roles are currently unpaid and voluntary. Eternal Labs does not offer a salary, stipend or benefits at this stage. If a paid arrangement is ever introduced, it will be agreed in writing before work begins.",
  },
  {
    question: "Is the work at Eternal Labs open source?",
    answer:
      "Eternal Labs intends to release completed products and eligible research outputs as open-source resources. Today, the website source is public on GitHub under Apache-2.0. Astral, Chronos and the LoRA Repair study do not yet have public repositories, licences or releases.",
  },
  {
    question: "What equal opportunities exist for school and fresher college students?",
    answer:
      "Commerce students assist with business potential and support engineers; Science students conduct research, publish work, and launch independent projects; and Arts & Humanities students contribute creative ideas, design, and storytelling.",
  },
  {
    question: "Is a resume mandatory when applying to Eternal Labs?",
    answer:
      "No. You can upload a PDF or DOCX resume as an optional bonus, or simply introduce yourself with your skills, interests, hobbies, and what you want to build. Every submission goes directly to our team inbox.",
  },
];

export default function CareersPage() {
  const groupedTracks = trackMeta
    .map((track) => ({
      ...track,
      roles: careersOpen.filter((role) => role.track === track.key),
    }))
    .filter((group) => group.roles.length > 0);

  const careersPageJsonLd = {
    "@type": "CollectionPage",
    "@id": absoluteUrl("/careers#webpage"),
    name: "Space, Science & AI Careers for Youth — Eternal Labs",
    description:
      "Apply to Eternal Labs across open roles in leadership, AI and ML, Space, science and materials, engineering, analytics, community and student pathways.",
    url: absoluteUrl("/careers"),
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
  };
  const jobsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      careersPageJsonLd,
      ...careersOpen.map((role) => ({
        "@type": "JobPosting",
        "@id": absoluteUrl(`/careers#${role.slug}`),
        identifier: {
          "@type": "PropertyValue",
          name: "Eternal Labs",
          value: role.slug,
        },
        title: role.title,
        description: `${role.summary} Role & Responsibilities: ${role.responsibilities.join(" ")} Expectations: ${role.requirements.join(" ")} All roles are currently unpaid and voluntary.`,
        datePosted: SITE_LAST_UPDATED,
        employmentType: "VOLUNTEER",
        directApply: true,
        jobLocationType: "TELECOMMUTE",
        applicantLocationRequirements: [
          {
            "@type": "Country",
            name: "Worldwide",
          },
        ],
        jobBenefits:
          "Unpaid and voluntary role with full visible credit for contributions. No salary, stipend or benefits at this stage.",
        hiringOrganization: {
          "@type": "Organization",
          "@id": absoluteUrl("/#organization"),
          name: "Eternal Labs",
          url: absoluteUrl("/"),
          logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/icon.svg"),
          },
        },
        url: absoluteUrl(`/careers#${role.slug}`),
        industry: role.area,
      })),
    ],
  };
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHeader
        title="Where the next generation steps into real discovery."
        lede="Eternal Labs is built for young innovative minds — because tomorrow's breakthroughs belong to those bold enough to question today. Everyone is welcome: school students, fresher college students, working professionals, and independent innovators."
        aside={
          <div className="space-y-2">
            <p>
              Projects are directed by our Core Team, and every member is assigned a clear role
              matched to their title — with full attribution for every contribution.
            </p>
            <p>
              All roles are currently unpaid and voluntary. Applying does not guarantee selection
              or a particular role.
            </p>
            <p className="data">
              Last updated: <time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
            </p>
          </div>
        }
      >
        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-twilight/70 pt-6 sm:grid-cols-3">
          <div>
            <dt className="meta">Structured roles</dt>
            <dd className="mt-1 font-mono text-[1.125rem] text-starlight">
              {careersOpen.length} positions
            </dd>
          </div>
          <div>
            <dt className="meta">Open to</dt>
            <dd className="mt-1 font-mono text-[1.125rem] text-starlight">
              School · College · Pros
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="meta">Recognition</dt>
            <dd className="mt-1 font-mono text-[1.125rem] text-foil">100% credited</dd>
          </div>
        </dl>
      </PageHeader>

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]" aria-labelledby="why-eternal">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="why-eternal" className="h-section max-w-[14ch]">
              How work is structured here.
            </h2>
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">
              Purposeful ambition paired with clarity: our Core Team defines each mission, assigns
              structured roles, and ensures every voice contributes meaningfully.
            </p>
          </div>
          <div className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {operatingPrinciples.map((pillar) => (
              <div key={pillar.headline} className="border-t border-twilight/70 py-6">
                <h3 className="h-sub text-starlight">{pillar.headline}</h3>
                <p className="mt-2.5 max-w-[44ch] text-[0.9375rem] leading-[1.7] text-dust">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContributorJourney id="careers-journey" showDisclosure />

      <section
        className="section border-t border-twilight/70 bg-deep/55"
        aria-labelledby="equal-opportunity"
      >
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="data text-foil/95 uppercase">Equal Opportunity Program</p>
              <h2 id="equal-opportunity" className="h-section mt-3 max-w-[18ch]">
                For school &amp; fresher college students.
              </h2>
            </div>
            <p className="max-w-[54ch] text-[0.9375rem] leading-[1.7] text-dust lg:col-span-6">
              Talent does not wait for graduation. Whether your strength lies in Science, Commerce,
              or Arts &amp; Humanities, Eternal Labs gives young minds an equal seat at the table.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {studentStreams.map((item) => (
              <article
                key={item.stream}
                className="flex flex-col justify-between border border-twilight/80 bg-void/50 p-6"
              >
                <div>
                  <p className="data text-foil/95 uppercase">{item.stream}</p>
                  <h3 className="h-sub mt-2.5 text-starlight">{item.headline}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.7] text-dust">{item.body}</p>
                </div>
                <div className="mt-6 border-t border-twilight/60 pt-4">
                  <a href={`#${item.slug}`} className="link text-[0.875rem]">
                    View role expectations &rarr;
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section border-t border-twilight/70 bg-deep/30"
        aria-labelledby="open-roles"
      >
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
                <h2 id="open-roles" className="h-section">
                  All open roles
                </h2>
                <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">
                  Global, remote, and structured around real Core Team initiatives across Space,
                  Science, AI, Analytics, Community, and Student Pathways.
                </p>
                <p className="mt-4 max-w-[34ch] border-l border-foil/40 pl-4 text-[0.9375rem] leading-[1.7] text-starlight/85">
                  Inspect active initiatives like{" "}
                  <Link href="/projects/astral" className="link">
                    Astral
                  </Link>
                  ,{" "}
                  <Link href="/projects/chronos" className="link">
                    Chronos
                  </Link>
                  , and{" "}
                  <Link href="/projects/lora-repair" className="link">
                    LoRA Repair
                  </Link>{" "}
                  before introducing yourself.
                </p>

                {groupedTracks.length > 0 ? (
                  <nav aria-label="Role tracks" className="mt-7 border-t border-twilight/70 pt-5">
                    <p className="meta text-starlight/80">Jump to a track</p>
                    <ul className="mt-3 flex flex-col gap-2.5 text-[0.9375rem]">
                      {groupedTracks.map((group) => (
                        <li key={group.key}>
                          <a href={`#track-${group.anchor}`} className="link">
                            {group.headline}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-8">
              {groupedTracks.length > 0 ? (
                <div className="space-y-14">
                  {groupedTracks.map((group, trackIndex) => (
                    <section key={group.key} id={`track-${group.anchor}`} className="scroll-mt-28">
                      <div className="mb-4 border-b border-twilight/70 pb-4">
                        <p className="data text-foil/95 uppercase">
                          {String(trackIndex + 1).padStart(2, "0")} · {group.headline}
                        </p>
                        <p className="mt-2 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-dust">
                          {group.subline}
                        </p>
                      </div>
                      <div>
                        {group.roles.map((role) => (
                          <RoleCard key={role.slug} role={role} />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              ) : (
                <EmptyState
                  action={
                    <Link href="/contact" className="link text-[0.9375rem]">
                      Introduce yourself anyway
                    </Link>
                  }
                >
                  Our doors remain open to curious minds. Write to us with your discipline and what
                  you wish to build.
                </EmptyState>
              )}
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        id="careers-faq"
        heading="Careers & pathways FAQ."
        items={careersFaqs}
        surface="plain"
      />

      <ContributionsNote id="careers-contributions" />

      <section className="section border-t border-twilight/70 bg-deep/65" aria-labelledby="apply">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="apply" className="h-section max-w-[14ch]">
              Bring curiosity. Earn your place.
            </h2>
          </div>
          <div className="space-y-5 lg:col-span-8">
            <p className="max-w-[60ch] text-[1.0625rem] leading-[1.72] text-starlight/85">
              School students, fresher college students, working professionals, and independent
              innovators all apply through the same human-first introduction. Tell us your chosen
              role, your domains, your skills, and what drives you.
            </p>
            <p className="max-w-[60ch] text-[0.9375rem] leading-[1.7] text-dust">
              Every introduction is reviewed personally by our team — never discarded by an
              automated filter. Applying does not automatically guarantee selection or a particular
              role: the Core Team assigns suitable contributors according to project needs and
              available capacity.
            </p>
            <p className="disclosure max-w-[60ch] text-[0.9375rem] leading-[1.7] text-starlight/85">
              All roles are currently unpaid and voluntary. Eternal Labs does not offer a salary,
              stipend or benefits at this stage. If a paid arrangement is ever introduced, it will
              be agreed in writing before any work begins.
            </p>
            <p className="max-w-[60ch] text-[0.9375rem] leading-[1.7] text-dust">
              Want to understand the process first?{" "}
              <Link href="/#how-we-build" className="link">
                Read how we build together
              </Link>{" "}
              and the{" "}
              <Link href="/#open-source" className="link">
                open-source commitment
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/contact" className="btn btn--primary">
                Send your introduction
              </Link>
              <Link href="/projects" className="btn btn--quiet">
                Explore active projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
