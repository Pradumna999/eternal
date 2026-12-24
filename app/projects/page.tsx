import type { Metadata } from "next";
import Link from "next/link";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { PageHeader } from "@/components/site/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { domains, getDomainByKey } from "@/content/domains";
import { projectsVisible } from "@/lib/content";
import { statusLabels } from "@/lib/content/status";
import {
  breadcrumbJsonLd,
  BROAD_DISCOVERY_KEYWORDS,
  SITE_LAST_UPDATED,
  socialMetadata,
} from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Open Space, AI & Science Projects — Eternal Labs",
  },
  description:
    "Explore Eternal Labs projects: Astral orbital triage, LoRA quantization research, Chronos satellite vision, and proposed amorphous materials MLIPs research. Join today.",
  keywords: [
    ...BROAD_DISCOVERY_KEYWORDS,
    "Eternal Labs projects",
    "Astral conjunction screening",
    "Chronos satellite change detection",
    "LoRA quantization repair",
    "Pradumna Singh projects",
    "open space and AI software",
  ],
  alternates: { canonical: "/projects" },
  ...socialMetadata({
    title: "Open Space, AI & Science Projects — Eternal Labs",
    description:
      "Explore Eternal Labs projects: Astral orbital triage, LoRA quantization research, Chronos satellite vision, and proposed amorphous materials MLIPs research.",
    path: "/projects",
  }),
};

export default function ProjectsPage() {
  const projects = [...projectsVisible];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/projects#webpage"),
    name: "Open Space, AI & Science Projects — Eternal Labs",
    description:
      "Explore Eternal Labs projects: Astral orbital triage, LoRA quantization research, Chronos satellite vision, and proposed amorphous materials MLIPs research.",
    url: absoluteUrl("/projects"),
    dateModified: SITE_LAST_UPDATED,
    inLanguage: "en-GB",
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#organization") },
    publisher: { "@id": absoluteUrl("/#organization") },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl("/opengraph-image"),
      width: 1200,
      height: 630,
    },
    mainEntity: {
      "@type": "ItemList",
      name: "Eternal Labs projects",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: absoluteUrl(`/projects/${project.slug}`),
      })),
    },
  };
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHeader
        title="Projects built to become products."
        lede="Eternal Labs is an original parent foundry launching focused projects across Space, Science, and AI. Core initiatives are guided by our Core Team and stand open for ambitious minds to scale and deploy alongside us."
        aside={
          <div className="space-y-2">
            <p>
              Every project keeps its truth intact — its methods, its progress, and its open
              questions — while inviting co-builders to carry it into deployment.
            </p>
            <p className="data">
              Last updated: <time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
            </p>
          </div>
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

      {projects.length > 0 ? (
        <section
          className="section border-t border-twilight/70 bg-deep/45"
          aria-labelledby="project-matrix"
        >
          <div className="container-page">
            <p className="data text-foil/95 uppercase">Quick Comparison</p>
            <h2 id="project-matrix" className="h-section mt-3">
              Project records at a glance
            </h2>
            <div className="mt-8 overflow-x-auto border-t border-twilight/70">
              <table className="w-full min-w-[640px] border-collapse text-left text-[0.9375rem]">
                <thead>
                  <tr className="border-b border-twilight/70 text-[0.8125rem] text-dust">
                    <th className="py-3.5 pr-6 font-medium">Project</th>
                    <th className="py-3.5 pr-6 font-medium">Frontier</th>
                    <th className="py-3.5 pr-6 font-medium">Status</th>
                    <th className="py-3.5 font-medium">Primary Stack</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.slug} className="border-b border-twilight/50">
                      <td className="py-4 pr-6">
                        <Link href={`/projects/${project.slug}`} className="link font-medium">
                          {project.title}
                        </Link>
                      </td>
                      <td className="py-4 pr-6 text-dust">
                        {getDomainByKey(project.domain)?.name ?? project.domain}
                      </td>
                      <td className="data py-4 pr-6">{statusLabels[project.status]}</td>
                      <td className="py-4 text-dust">{project.stack?.join(", ") ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
