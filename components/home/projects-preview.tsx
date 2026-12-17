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
              Milestone projects &amp; future products
            </h2>
            <p className="mt-4 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-dust">
              Core initiatives are defined by our Core Team, with contributors assigned to clear
              roles matched to their titles. Every project here stands open for young innovators,
              students, and professionals to advance and deploy with full attribution.
            </p>
          </div>
          <div className="flex flex-wrap gap-6">
            <Link href="/careers" className="link text-[0.9375rem]">
              Co-build a project
            </Link>
            <Link href="/projects" className="link text-[0.9375rem]">
              All projects
            </Link>
          </div>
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
