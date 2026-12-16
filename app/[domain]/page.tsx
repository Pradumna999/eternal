import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DomainIllustration } from "@/components/domains/illustrations";
import { ProjectRow } from "@/components/projects/project-row";
import { PageHeader } from "@/components/site/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { domains, getDomainByPath } from "@/content/domains";
import { getOpenProblems, getProjectsInDomain, projectsVisible } from "@/lib/content";
import type { Project } from "@/lib/content/schema";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return domains.map((domain) => ({ domain: domain.path }));
}

const domainKeywords: Record<string, string[]> = {
  space: [
    "space technology",
    "Kepler exoplanet data",
    "Hubble Space Telescope archives",
    "exoplanet discovery AI",
    "Martian terrain analysis",
    "Mars imagery models",
    "orbital conjunction screening",
    "satellite close approach prediction",
    "Earth observation change detection",
    "space software Eternal Labs",
  ],
  materials: [
    "materials discovery AI",
    "computational materials science",
    "crystal structure prediction",
    "learned interatomic potentials",
    "scientific research tools",
    "open science software",
    "physics and chemistry computation",
    "Materials Project NOMAD",
  ],
  "ai-ml": [
    "AI and machine learning research",
    "independent AI research lab",
    "AI for space and science",
    "custom ML models",
    "quantization and LoRA repair",
    "scientific machine learning",
    "model reliability and evaluation",
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ domain: string }>;
}): Promise<Metadata> {
  const { domain: path } = await params;
  const domain = getDomainByPath(path);
  if (!domain) return {};

  return {
    title: domain.name,
    description: `${domain.tagline} ${domain.summary}`,
    keywords: [domain.name, ...domain.highlights, ...(domainKeywords[domain.key] ?? [])],
    alternates: { canonical: `/${domain.path}` },
    openGraph: {
      title: `${domain.name} — Eternal Labs`,
      description: `${domain.tagline} ${domain.summary}`,
      url: `/${domain.path}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${domain.name} — Eternal Labs`,
      description: domain.tagline,
    },
  };
}

const subdomainLabels: Record<string, string> = {
  "ai-for-science": "AI for science",
  "core-ai": "Core AI research",
};

function ProjectList({ projects, emptyCopy }: { projects: Project[]; emptyCopy: string }) {
  if (projects.length === 0) {
    return (
      <EmptyState
        action={
          <Link href="/projects" className="link text-[0.9375rem]">
            See all projects
          </Link>
        }
      >
        {emptyCopy}
      </EmptyState>
    );
  }

  return (
    <div className="border-b border-twilight/70">
      {projects.map((project) => (
        <ProjectRow key={project.slug} project={project} />
      ))}
    </div>
  );
}

export default async function DomainPage({ params }: { params: Promise<{ domain: string }> }) {
  const { domain: path } = await params;
  const domain = getDomainByPath(path);
  if (!domain) notFound();

  const projects = getProjectsInDomain(domain.key);
  const openProblems = getOpenProblems(domain.key);
  const totalVisible = projectsVisible.filter((project) => project.domain === domain.key).length;

  const domainJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${domain.name} — Eternal Labs`,
    description: domain.summary,
    url: absoluteUrl(`/${domain.path}`),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: domain.name, item: absoluteUrl(`/${domain.path}`) },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(domainJsonLd) }}
      />
      <PageHeader
        title={domain.name}
        lede={domain.tagline}
        aside={
          <div className="space-y-3">
            <p className="data text-foil/90 uppercase">{domain.roleLabel}</p>
            <p>
              {totalVisible > 0
                ? `${totalVisible} ${totalVisible === 1 ? "project" : "projects"} listed, with status and limitations.`
                : "No public projects yet. The first one will be posted here with its status and its limitations."}
            </p>
          </div>
        }
      >
        <ul className="mt-7 flex flex-wrap gap-2" aria-label="Domain capabilities">
          {domain.highlights.map((item) => (
            <li
              key={item}
              className="border border-twilight/80 bg-deep/65 px-2.5 py-1 font-mono text-[0.75rem] text-starlight/85"
            >
              {item}
            </li>
          ))}
        </ul>
      </PageHeader>

      <section className="container-page pt-[clamp(2.5rem,5vw,4rem)]">
        <DomainIllustration name={domain.illustration} className="max-w-[940px]" />
      </section>

      <section className="section--tight container-page pt-[clamp(3rem,6vw,5rem)]">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {domain.intro.map((paragraph, index) => (
            <p
              key={index}
              className="max-w-[54ch] text-[1.0625rem] leading-[1.72] text-starlight/85 lg:col-span-6"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {domain.focus ? (
        <section className="container-page pt-[clamp(1rem,3vw,2rem)]" aria-label="What we work on">
          <dl className="border-t border-twilight/70">
            {domain.focus.map((item) => (
              <div
                key={item.title}
                className="grid gap-3 border-b border-twilight/60 py-6 sm:grid-cols-12 sm:gap-8"
              >
                <dt className="h-sub text-starlight sm:col-span-4">{item.title}</dt>
                <dd className="max-w-[58ch] text-[0.9375rem] leading-[1.72] text-dust sm:col-span-8">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {domain.sections ? (
        <section className="container-page pt-[clamp(3rem,6vw,5rem)]" aria-label="Research areas">
          {domain.sections.map((section, index) => (
            <div
              key={section.title}
              className={`grid gap-4 py-8 sm:grid-cols-12 sm:gap-8 ${
                index === 0 ? "border-t border-twilight/70" : ""
              } border-b border-twilight/60`}
            >
              <h2 className="h-section text-[clamp(1.6rem,2.4vw,2.1rem)] sm:col-span-4">
                {section.title}
              </h2>
              <p className="max-w-[62ch] text-[0.9375rem] leading-[1.75] text-dust sm:col-span-8">
                {section.body}
              </p>
            </div>
          ))}
        </section>
      ) : null}

      {domain.caveat ? (
        <section className="container-page pt-[clamp(2.5rem,5vw,4rem)]">
          <p className="max-w-[62ch] border-l border-foil/45 pl-5 text-[0.9375rem] leading-[1.75] text-starlight/80">
            {domain.caveat}
          </p>
        </section>
      ) : null}

      <section className="section container-page" aria-labelledby="domain-projects">
        <h2 id="domain-projects" className="h-section mb-8">
          Projects
        </h2>

        {domain.sections ? (
          <div className="grid gap-12">
            {(["ai-for-science", "core-ai"] as const).map((key) => {
              const subset = projects.filter((project) => project.subdomain === key);
              if (subset.length === 0) return null;
              return (
                <div key={key}>
                  <h3 className="meta mb-4 text-starlight/80">{subdomainLabels[key]}</h3>
                  <ProjectList
                    projects={subset}
                    emptyCopy="No public projects in this area yet."
                  />
                </div>
              );
            })}
            {projects.some((project) => !project.subdomain) ? (
              <div>
                <h3 className="meta mb-4 text-starlight/80">Other work</h3>
                <ProjectList
                  projects={projects.filter((project) => !project.subdomain)}
                  emptyCopy="No public projects in this area yet."
                />
              </div>
            ) : null}
            {projects.length === 0 ? (
              <ProjectList
                projects={projects}
                emptyCopy="The first project in this domain will be posted here once it is ready to describe in public."
              />
            ) : null}
          </div>
        ) : (
          <ProjectList
            projects={projects}
            emptyCopy="The first project in this domain will be posted here once it is ready to describe in public."
          />
        )}
      </section>

      <section
        className="section border-t border-twilight/70 bg-deep/55"
        aria-labelledby="domain-problems"
      >
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="domain-problems" className="h-section max-w-[14ch]">
              Open problems
            </h2>
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">
              Questions a project has published so that someone outside the lab can pick them up.
            </p>
          </div>
          <div className="lg:col-span-8">
            {openProblems.length > 0 ? (
              <dl className="border-t border-twilight/70">
                {openProblems.map((problem) => (
                  <div key={`${problem.project.slug}-${problem.title}`} className="border-b border-twilight/60 py-6">
                    <dt className="h-sub">{problem.title}</dt>
                    <dd className="mt-2 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-dust">
                      {problem.description}
                    </dd>
                    <dd className="mt-3">
                      <Link
                        href={`/projects/${problem.project.slug}`}
                        className="link text-[0.9375rem]"
                      >
                        From {problem.project.title}
                      </Link>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <EmptyState
                action={
                  <Link href="/community" className="link text-[0.9375rem]">
                    How collaboration works
                  </Link>
                }
              >
                No open problems are posted yet. They appear here when a project goes public, written
                so that someone outside the lab can start on one.
              </EmptyState>
            )}
          </div>
        </div>
      </section>

      <section className="section container-page" aria-labelledby="domain-data">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="domain-data" className="h-section max-w-[16ch]">
              {domain.dataHeading}
            </h2>
            <p className="mt-4 max-w-[36ch] text-[0.8125rem] leading-relaxed text-dust">
              {domain.dataNote}
            </p>
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-x-10 border-t border-twilight/70 sm:grid-cols-2">
              {domain.dataSources.map((source) => (
                <li key={source.url} className="border-b border-twilight/60 py-4">
                  <a
                    href={source.url}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                    rel="noreferrer noopener"
                  >
                    <span className="text-[0.9375rem] text-starlight/90 underline decoration-transparent underline-offset-4 transition-colors hover:text-foil hover:decoration-foil">
                      {source.name}
                    </span>
                    <span className="data text-[0.75rem]">{new URL(source.url).host}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section--tight border-t border-twilight/70 bg-deep/55">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="h-section max-w-[16ch]">Co-build this frontier with us.</h2>
            <p className="mt-4 max-w-[54ch] text-[0.9375rem] leading-[1.7] text-dust">
              {domain.invitation}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link href="/careers" className="btn btn--primary">
              Explore open roles
            </Link>
            <Link href="/contact" className="btn btn--quiet">
              Introduce yourself
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
