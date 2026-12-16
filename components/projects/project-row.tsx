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
        className="group grid gap-x-6 gap-y-4 py-8 sm:py-9 lg:grid-cols-12 lg:items-baseline"
      >
        <div className="lg:col-span-5">
          <h3 className="project-row__title font-display text-[clamp(1.6rem,2.6vw,2.15rem)] leading-[1.05] tracking-[-0.02em]">
            {project.title}
          </h3>
          {project.tags.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Project tags">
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
        </div>
        <p className="max-w-[46ch] text-[0.9375rem] leading-relaxed text-dust lg:col-span-4">
          {project.summary}
        </p>
        <div className="flex flex-wrap items-center gap-4 lg:col-span-3 lg:justify-end">
          <StatusMarker status={project.status} />
          <span className="hidden text-[0.8125rem] text-dust/80 sm:inline">
            {domain?.shortName ?? project.domain}
          </span>
          {isDraftVisible && project.visibility === "draft" ? <DraftMarker /> : null}
          <span className="data text-limb-ink transition-transform group-hover:translate-x-0.5" aria-hidden="true">
            &rarr;
          </span>
        </div>
      </Link>
    </article>
  );
}
