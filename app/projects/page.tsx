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
    "Projects inside Eternal Labs — real milestones built to prove capability and designed to grow into standalone Space, Science & Materials, and AI products with our collaborators.",
  keywords: [
    "Eternal Labs projects",
    "Astral conjunction screening",
    "Chronos satellite change detection",
    "LoRA quantization repair",
    "space technology software",
    "AI research projects",
  ],
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — Eternal Labs",
    description: "Milestone projects and future products inside the Eternal Labs umbrella.",
    url: "/projects",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — Eternal Labs",
    description: "Explore Eternal Labs milestone projects in Space Technology and AI/ML.",
  },
};

export default function ProjectsPage() {
  const projects = [...projectsVisible];

  return (
    <>
      <PageHeader
        title="Projects built to become products."
        lede="Eternal Labs is an original parent foundry launching focused projects across Space, Science, and AI. These milestones prove what we can build — and stand open for ambitious minds to scale and deploy alongside us."
        aside={
          <p>
            Every project keeps its truth intact — its methods, its progress, and its open
            questions — while inviting co-builders to carry it into deployment.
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
