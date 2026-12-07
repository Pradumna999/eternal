import Link from "next/link";
import { DraftMarker, StatusMarker } from "@/components/projects/status-marker";
import { getDomainByKey } from "@/content/domains";
import { isDraftVisible } from "@/lib/visibility";
import type { Project } from "@/lib/content/schema";

export function ProjectRow({ project }: { project: Project }) {
  const domain = getDomainByKey(project.domain);

  return (
    <article className="project-row border-t border-twilight/70">
      <Link
        href={`/projects/${project.slug}`}
        className="grid gap-x-6 gap-y-3 py-8 sm:py-9 lg:grid-cols-12 lg:items-baseline"
      >
        <div className="lg:col-span-6">
          <h3 className="project-row__title font-display text-[clamp(1.6rem,2.6vw,2.15rem)] leading-[1.05] tracking-[-0.02em]">
            {project.title}
          </h3>
        </div>
        <p className="max-w-[46ch] text-[0.9375rem] leading-relaxed text-dust lg:col-span-4">
          {project.summary}
        </p>
        <div className="flex flex-wrap items-center gap-4 lg:col-span-2 lg:justify-end">
          <StatusMarker status={project.status} />
          <span className="hidden text-[0.8125rem] text-dust/80 sm:inline">
            {domain?.shortName ?? project.domain}
          </span>
          {isDraftVisible && project.visibility === "draft" ? <DraftMarker /> : null}
        </div>
      </Link>
    </article>
  );
}
