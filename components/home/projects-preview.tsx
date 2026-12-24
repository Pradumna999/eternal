import Link from "next/link";
import { ProjectVisual } from "@/components/projects/project-visual";
import { StatusMarker } from "@/components/projects/status-marker";
import { EmptyState } from "@/components/ui/empty-state";
import { getDomainByKey } from "@/content/domains";
import { getHighlightedProjects } from "@/lib/content";
import type { ProjectStatus } from "@/lib/content/status";

const statusNotes: Partial<Record<ProjectStatus, string>> = {
  active: "Active research",
  "in-development": "In development",
  proposed: "Proposed research / future scope — not active",
};

export function ProjectsPreview() {
  const projects = getHighlightedProjects(4);

  return (
    <section
      id="work"
      className="section border-t border-twilight/70 bg-deep/55"
      aria-labelledby="projects-title"
    >
      <div className="container-page">
        <div className="mb-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="data text-foil/95 uppercase">Our Work · Research Frontiers</p>
            <h2 id="projects-title" className="h-section mt-3 max-w-[16ch]">
              Our work, project by project.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[52ch] text-[0.9375rem] leading-[1.7] text-dust">
              Core initiatives are defined by our Core Team, with contributors assigned to clear
              roles matched to their titles. Active research, projects in development and proposed
              directions are labelled separately.
            </p>
            <div className="mt-5 flex flex-wrap gap-6">
              <Link href="/projects" className="link text-[0.9375rem]">
                All projects
              </Link>
              <Link href="/careers" className="link text-[0.9375rem]">
                Find your place
              </Link>
            </div>
          </div>
        </div>

        {projects.length > 0 ? (
          <div className="work-list">
            {projects.map((project) => {
              const domain = getDomainByKey(project.domain);
              const note = statusNotes[project.status];

              return (
                <article key={project.slug} className="work-item">
                  <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-5">
                      {project.visual ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="block"
                          aria-label={`Explore ${project.title}`}
                        >
                          <ProjectVisual kind={project.visual} />
                        </Link>
                      ) : null}
                    </div>
                    <div className="flex flex-col justify-center lg:col-span-7">
                      <p className="data flex flex-wrap items-center gap-x-3 gap-y-1 text-foil/95 uppercase">
                        <span>{domain?.name ?? project.domain}</span>
                      </p>
                      <h3 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.03] tracking-[-0.02em]">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="project-row__title"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-4 max-w-[52ch] text-[1rem] leading-[1.72] text-starlight/85">
                        {project.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                        <StatusMarker status={project.status} />
                        {note ? (
                          <span className="text-[0.8125rem] text-dust">{note}</span>
                        ) : null}
                      </div>
                      {project.tags.length > 0 ? (
                        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Project tags">
                          {project.tags.slice(0, 3).map((tag) => (
                            <li
                              key={tag}
                              className="border border-twilight/75 px-2 py-0.5 font-mono text-[0.72rem] text-dust"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      <div className="mt-6">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="link text-[0.9375rem]"
                        >
                          Explore Project &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <EmptyState
            action={
              <>
                <Link href="/contact" className="link text-[0.9375rem]">
                  Apply Now
                </Link>
                <Link href="/projects" className="link text-[0.9375rem]">
                  See all projects
                </Link>
              </>
            }
          >
            The project log starts with our first public project. Follow along, or help write it.
          </EmptyState>
        )}
      </div>
    </section>
  );
}
