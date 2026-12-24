import Link from "next/link";
import { StatusMarker } from "@/components/projects/status-marker";
import { getDomainByKey } from "@/content/domains";
import type { Project, TeamMember } from "@/lib/content/schema";

export function ProjectFactSheet({
  project,
  team,
}: {
  project: Project;
  team: { member: TeamMember; role: string }[];
}) {
  const domain = getDomainByKey(project.domain);
  const links = project.links
    ? ([
        ["Repository", project.links.repo],
        ["Paper", project.links.paper],
        ["Demo", project.links.demo],
        ["Dataset", project.links.dataset],
      ].filter(([, href]) => Boolean(href)) as [string, string][])
    : [];

  return (
    <aside aria-label="Project fact sheet">
      <dl className="factsheet">
        <div className="fact">
          <dt>Status</dt>
          <dd>
            <StatusMarker status={project.status} />
          </dd>
        </div>
        <div className="fact">
          <dt>{project.status === "proposed" ? "Record opened" : "Started"}</dt>
          <dd className="data">{project.startedAt}</dd>
        </div>
        <div className="fact">
          <dt>Domain</dt>
          <dd>
            {domain ? (
              <Link href={`/${domain.path}`} className="link">
                {domain.name}
              </Link>
            ) : (
              project.domain
            )}
          </dd>
        </div>
        {project.tags.length > 0 ? (
          <div className="fact">
            <dt>Tags</dt>
            <dd>{project.tags.join(", ")}</dd>
          </div>
        ) : null}
        {project.stack && project.stack.length > 0 ? (
          <div className="fact">
            <dt>Stack</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
        ) : null}
        {links.length > 0 ? (
          <div className="fact">
            <dt>Links</dt>
            <dd className="flex flex-col gap-1">
              {links.map(([label, href]) => (
                <a key={label} href={href} className="link" rel="noreferrer noopener">
                  {label}
                </a>
              ))}
            </dd>
          </div>
        ) : null}
        {team.length > 0 ? (
          <div className="fact">
            <dt>Team</dt>
            <dd className="flex flex-col gap-1">
              {team.map(({ member, role }) => (
                <span key={member.slug}>
                  <Link href={`/team#${member.slug}`} className="link">
                    {member.name}
                  </Link>
                  <span className="text-dust">, {role}</span>
                </span>
              ))}
            </dd>
          </div>
        ) : null}
        <div className="fact">
          <dt>Project ID</dt>
          <dd className="data">{project.slug}</dd>
        </div>
      </dl>
      <p className="mt-4 text-[0.8125rem] leading-relaxed text-dust">
        This record changes as the work does. Limitations stay on the page after results arrive.
      </p>
    </aside>
  );
}
