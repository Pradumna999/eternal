import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { careersOpen } from "@/lib/content";
import type { CareerRole } from "@/lib/content/schema";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Eternal Labs — remote global roles for CS, ECE, Aerospace, Physics, B.Tech, B.Sc, Master's, PhD, BBA, MBA, MCA, ex-student founders, CTOs, and independent researchers building Space, Science, Materials & AI products.",
  keywords: [
    "Eternal Labs careers",
    "space technology jobs",
    "aerospace engineering remote jobs",
    "AI ML research engineer",
    "materials discovery researcher",
    "student research fellowship",
    "independent AI researcher",
    "BTech BSc MSc PhD tech jobs",
    "BBA MBA MCA startup strategy roles",
    "ex student founder fellowship",
    "CTO startup opportunity",
    "remote science jobs",
  ],
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers — Eternal Labs",
    description:
      "I cannot build this empire alone. Join our global team across Space, Science & Materials, AI Research, and Growth.",
    url: "/careers",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers — Eternal Labs",
    description:
      "Open remote roles for engineers, scientists, independent researchers, strategists, and ex-founders in Space, Science, and AI.",
  },
};

const talentPillars = [
  {
    headline: "Your degree isn't your ceiling.",
    body: "Whether you are in B.Tech, B.Sc, M.Sc, MCA, BBA, MBA, PhD, or self-taught at 2 a.m. — we measure you by curiosity, heart, and what you build with us.",
  },
  {
    headline: "Work alongside the founder. Ship to the world.",
    body: "No fetching coffee or watching from the sidelines. You co-build real Space, Materials, and AI projects directly with us and take them all the way to deployment.",
  },
  {
    headline: "Every contribution carries your name.",
    body: "Young builders deserve visible authorship. Every line of code, paper, architecture, and market breakthrough is permanently credited to the people who made it real.",
  },
  {
    headline: "An original parent home. Products inside.",
    body: "Eternal Labs is an original parent venture where every project — from cosmic and orbital software to materials tools and AI models — can grow into its own standalone product.",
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
    headline: "Founding Leadership",
    subline:
      "For technical architects, ex-student founders, and ex-R&D / space leaders ready to co-command the mission.",
  },
  {
    key: "engineering",
    anchor: "engineering",
    headline: "Engineering, Space & Cosmic Systems",
    subline:
      "For CS, ECE, Aerospace, B.Tech, M.Tech, MCA, and ex-space company builders working on orbital systems, Kepler/Hubble data, Martian terrain, and deployed products.",
  },
  {
    key: "research",
    anchor: "research",
    headline: "Frontier Science, Materials & Independent AI Research",
    subline:
      "For Physics, Chemistry, Math, B.Sc, Master's, PhD & self-driven researchers advancing materials discovery, research tools, and original AI models.",
  },
  {
    key: "growth",
    anchor: "growth",
    headline: "Business, Market Intelligence & Global Awareness",
    subline:
      "For BBA, MBA, MCA, economics, and strategic communicators comparing markets for our products and awakening the world to our vision.",
  },
  {
    key: "open-call",
    anchor: "open-call",
    headline: "Ex-Founders & Wildcard Builders",
    subline:
      "For former student founders, polymaths, and anyone deeply drawn to Space, Science, and AI whose talent refuses a single box.",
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

      <p className="mt-4 max-w-[60ch] text-[1rem] leading-[1.7] text-starlight/85">{role.summary}</p>

      <div className="mt-6 grid gap-8 sm:grid-cols-2">
        <div>
          <h5 className="meta text-starlight/80">What you will co-build</h5>
          <ul className="mt-3 flex flex-col gap-2.5">
            {role.responsibilities.map((item) => (
              <li key={item} className="max-w-[44ch] text-[0.9375rem] leading-[1.65] text-dust">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="meta text-starlight/80">Who thrives here</h5>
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
          Step into this role
        </Link>
        <Link href="/projects" className="text-[0.875rem] text-dust transition-colors hover:text-starlight">
          See the milestone projects you&apos;ll build on
        </Link>
      </div>
    </article>
  );
}

export default function CareersPage() {
  const groupedTracks = trackMeta
    .map((track) => ({
      ...track,
      roles: careersOpen.filter((role) => role.track === track.key),
    }))
    .filter((group) => group.roles.length > 0);

  const jobsJsonLd = {
    "@context": "https://schema.org",
    "@graph": careersOpen.map((role) => ({
      "@type": "JobPosting",
      title: role.title,
      description: `${role.summary} Responsibilities: ${role.responsibilities.join(" ")}`,
      employmentType: role.commitment.toUpperCase().includes("PART-TIME") ? "PART_TIME" : "FULL_TIME",
      jobLocationType: "TELECOMMUTE",
      hiringOrganization: {
        "@type": "Organization",
        name: "Eternal Labs",
        sameAs: absoluteUrl("/"),
      },
      url: absoluteUrl(`/careers#${role.slug}`),
      industry: role.area,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobsJsonLd) }}
      />
      <PageHeader
        title="Don't just study the future. Co-author it."
        lede="I alone cannot build this empire. Eternal Labs is assembling a global intellectual army of young students, researchers, ex-founders, engineers, and strategists to collaborate across borders, deploy real products, and uplift humanity."
        aside={
          <p>
            No cold HR portals. No invisible labour. Every person who builds here gets full credit,
            mentorship, and extraordinary peers from around the world.
          </p>
        }
      >
        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-twilight/70 pt-6 sm:grid-cols-3">
          <div>
            <dt className="meta">Open roles</dt>
            <dd className="mt-1 font-mono text-[1.125rem] text-starlight">
              {careersOpen.length} tracks
            </dd>
          </div>
          <div>
            <dt className="meta">Collaboration</dt>
            <dd className="mt-1 font-mono text-[1.125rem] text-starlight">Global · Remote</dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="meta">Authorship</dt>
            <dd className="mt-1 font-mono text-[1.125rem] text-foil">100% credited</dd>
          </div>
        </dl>
      </PageHeader>

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]" aria-labelledby="why-eternal">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="why-eternal" className="h-section max-w-[14ch]">
              A home for restless minds.
            </h2>
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">
              Too many brilliant people sit disconnected in different cities, waiting for a real
              mission. This is where we find each other.
            </p>
          </div>
          <div className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {talentPillars.map((pillar) => (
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

      <section
        className="section border-t border-twilight/70 bg-deep/40"
        aria-labelledby="open-roles"
      >
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
                <h2 id="open-roles" className="h-section">
                  Open positions
                </h2>
                <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">
                  Global, remote, and deeply collaborative. Roles across STEM engineering, pure
                  science, independent research, business strategy, and founding leadership.
                </p>
                <p className="mt-4 max-w-[34ch] border-l border-foil/40 pl-4 text-[0.9375rem] leading-[1.7] text-starlight/85">
                  Already proven in public: explore{" "}
                  <Link href="/projects/astral" className="link">
                    Astral
                  </Link>{" "}
                  and{" "}
                  <Link href="/projects/lora-repair" className="link">
                    LoRA Repair
                  </Link>{" "}
                  to see the standard of work you will scale alongside us.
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
                  Even when no formal listing matches, our doors are never closed to curious,
                  passionate minds. Write to us with what you want to build.
                </EmptyState>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-twilight/70 bg-deep/65" aria-labelledby="apply">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="apply" className="h-section max-w-[14ch]">
              Come as you are. Build what lasts.
            </h2>
          </div>
          <div className="space-y-5 lg:col-span-8">
            <p className="max-w-[60ch] text-[1.0625rem] leading-[1.72] text-starlight/85">
              You do not need a glossy resume or connections at a famous institution. Send your
              name, what excites you most, what you bring — whether that is code, physics, orbital
              math, market insight, or sheer relentless energy — and one unexpected spark about who
              you are.
            </p>
            <p className="max-w-[60ch] text-[0.9375rem] leading-[1.7] text-dust">
              Every single note is read by a real human being who wants to discover the next great
              collaborator. If your heart resonates with Space, Science, and AI, let us talk.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/contact" className="btn btn--primary">
                Send your introduction
              </Link>
              <Link href="/projects" className="btn btn--quiet">
                Inspect our milestones
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
