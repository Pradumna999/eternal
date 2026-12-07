import Link from "next/link";
import { ProjectRow } from "@/components/projects/project-row";
import { EmptyState } from "@/components/ui/empty-state";
import { getHighlightedProjects } from "@/lib/content";

export function ProjectsPreview() {
  const projects = getHighlightedProjects(3);

  return (
    <section
      className="section border-t border-twilight/70 bg-deep/55"
      aria-labelledby="projects-title"
    >
      <div className="container-page">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="projects-title" className="h-section">
              Projects
            </h2>
            <p className="mt-4 max-w-[48ch] text-[0.9375rem] leading-[1.7] text-dust">
              Each project is recorded with its status, what has been tested, and what has not.
              Nothing is described as finished before it is.
            </p>
          </div>
          <Link href="/projects" className="link text-[0.9375rem]">
            All projects
          </Link>
        </div>

        {projects.length > 0 ? (
          <div className="border-b border-twilight/70">
            {projects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <EmptyState
            action={
              <>
                <Link href="/community" className="link text-[0.9375rem]">
                  Join the community
                </Link>
                <Link href="/contact" className="link text-[0.9375rem]">
                  Bring us a problem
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
