import type { Metadata } from "next";
import Link from "next/link";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { PageHeader } from "@/components/site/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { domains } from "@/content/domains";
import { projectsVisible } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every public Eternal Labs project, with its status, its data and its limitations. Nothing here is finished.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — Eternal Labs",
    description: "Public projects, with status, data and limitations stated plainly.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  const projects = [...projectsVisible];

  return (
    <>
      <PageHeader
        title="Projects"
        lede="Every public project, recorded with its status, the data behind it, and what has not been tested yet."
        aside={
          <p>
            Projects start as ideas and move through development to something published. The status
            on every entry is the honest one.
          </p>
        }
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]">
        {projects.length > 0 ? (
          <ProjectsExplorer
            projects={projects}
            domainOptions={domains.map((domain) => ({ key: domain.key, label: domain.shortName }))}
          />
        ) : (
          <EmptyState
            divider="bottom"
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
      </section>
    </>
  );
}
