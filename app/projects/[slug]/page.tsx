import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DraftMarker, StatusMarker } from "@/components/projects/status-marker";
import { ProjectFactSheet } from "@/components/projects/project-fact-sheet";
import { ProjectRow } from "@/components/projects/project-row";
import { EmptyState } from "@/components/ui/empty-state";
import { getDomainByKey } from "@/content/domains";
import {
  getProject,
  getProjectTeam,
  getRelatedProjects,
  projectsVisible,
} from "@/lib/content";
import { isDraftVisible } from "@/lib/visibility";
import { renderProjectBody } from "@/lib/content/mdx";
import { sortByDateDesc } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsVisible.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — Eternal Labs`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      publishedTime: project.startedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Eternal Labs`,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const domain = getDomainByKey(project.domain);
  const team = getProjectTeam(project);
  const updates = sortByDateDesc(project.updates ?? []);
  const related = getRelatedProjects(project);
  const body = await renderProjectBody(project.bodyPath);

  return (
    <>
      <header className="pt-[calc(var(--nav-h)+clamp(3rem,6vw,5rem))]">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8125rem] text-dust">
                {domain ? (
                  <Link href={`/${domain.path}`} className="link">
                    {domain.name}
                  </Link>
                ) : null}
                <StatusMarker status={project.status} />
                {isDraftVisible && project.visibility === "draft" ? <DraftMarker /> : null}
              </p>
              <h1 className="h-page mt-5 max-w-[20ch]">{project.title}</h1>
              <p className="lede mt-5 max-w-[50ch]">{project.summary}</p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <p className="meta">
                Started <span className="data">{project.startedAt}</span>
              </p>
              <p className="meta mt-1">
                {team.length > 0
                  ? `Worked on by ${team.map((entry) => entry.member.name).join(", ")}`
                  : "Team to be listed"}
              </p>
            </div>
          </div>

          {project.heroImage ? (
            <figure className="mt-10">
              <Image
                src={project.heroImage.src}
                alt={project.heroImage.alt}
                width={1600}
                height={900}
                className="h-auto w-full border border-twilight/60"
                priority
              />
              {project.heroImage.credit ? (
                <figcaption className="meta mt-3">{project.heroImage.credit}</figcaption>
              ) : null}
            </figure>
          ) : null}

          <hr className="rule mt-10" />
        </div>
      </header>

      <section className="container-page py-[clamp(2.5rem,5vw,4.5rem)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="mdx">{body}</div>
          </div>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <ProjectFactSheet project={project} team={team} />
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-twilight/70 bg-deep/55" aria-labelledby="updates">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="updates" className="h-section">
              Updates
            </h2>
            <p className="mt-4 max-w-[32ch] text-[0.9375rem] leading-[1.7] text-dust">
              Progress, in the order it happened. Nothing is added here that did not happen.
            </p>
          </div>
          <div className="lg:col-span-8">
            {updates.length > 0 ? (
              <div className="timeline">
                {updates.map((update) => (
                  <article key={`${update.date}-${update.title}`} className="timeline__item">
                    <p className="data">{update.date}</p>
                    <h3 className="mt-1 text-[1.0625rem] font-semibold tracking-[-0.008em]">
                      {update.title}
                    </h3>
                    <p className="mt-2 max-w-[56ch] text-[0.9375rem] leading-relaxed text-dust">
                      {update.body}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <EmptyState compact>No updates yet. The first entry appears when something happens.</EmptyState>
            )}
          </div>
        </div>
      </section>

      <section className="section container-page" aria-labelledby="contribute">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="contribute" className="h-section max-w-[12ch]">
              Work on this
            </h2>
            <p className="mt-4 max-w-[32ch] text-[0.9375rem] leading-[1.7] text-dust">
              Projects are open to contributors. Start with a problem, or write to us with what you
              can do.
            </p>
            <Link href="/contact?interest=collaborate" className="link mt-5 inline-block text-[0.9375rem]">
              Get in touch
            </Link>
          </div>
          <div className="lg:col-span-8">
            {project.openProblems && project.openProblems.length > 0 ? (
              <dl className="border-t border-twilight/70">
                {project.openProblems.map((problem) => (
                  <div key={problem.title} className="border-b border-twilight/60 py-5">
                    <dt className="h-sub">{problem.title}</dt>
                    <dd className="mt-2 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-dust">
                      {problem.description}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <EmptyState compact>
                No open problems are posted yet. When they are, they will be written so that someone
                outside the lab can start on one.
              </EmptyState>
            )}
          </div>
        </div>
      </section>

      <section className="section--tight border-t border-twilight/70" aria-labelledby="related">
        <div className="container-page">
          <h2 id="related" className="h-section mb-8">
            Related projects
          </h2>
          {related.length > 0 ? (
            <div className="border-b border-twilight/70">
              {related.map((candidate) => (
                <ProjectRow key={candidate.slug} project={candidate} />
              ))}
            </div>
          ) : (
            <p className="text-[0.9375rem] leading-[1.7] text-dust">
              No other public projects in this domain yet. See{" "}
              <Link href="/projects" className="link">
                all projects
              </Link>
              .
            </p>
          )}
        </div>
      </section>
    </>
  );
}
