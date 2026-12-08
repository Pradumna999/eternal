import { existsSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { careers } from "@/content/careers";
import { domains, type DomainKey } from "@/content/domains";
import { events } from "@/content/events";
import { log } from "@/content/log";
import { projects } from "@/content/projects";
import { publications } from "@/content/publications";
import { team } from "@/content/team";
import { sortByDateDesc } from "@/lib/format";
import {
  careerRoleSchema,
  domainContentSchema,
  logEntrySchema,
  projectSchema,
  publicationSchema,
  siteEventSchema,
  teamMemberSchema,
  type CareerRole,
  type DomainContent,
  type LogEntry,
  type Project,
  type Publication,
  type SiteEvent,
  type TeamMember,
} from "@/lib/content/schema";

/**
 * Draft entries are visible while developing and excluded from production
 * builds. `next build` sets NODE_ENV=production, so drafts never reach the
 * static output unless their visibility is changed to "public".
 */
const isProductionBuild = process.env.NODE_ENV === "production";

function parseEntries<T>(
  file: string,
  schema: z.ZodType<T, unknown>,
  entries: readonly unknown[],
): T[] {
  const results: T[] = [];
  const problems: string[] = [];

  entries.forEach((entry, index) => {
    const parsed = schema.safeParse(entry);
    if (parsed.success) {
      results.push(parsed.data);
      return;
    }

    const identity =
      typeof entry === "object" && entry !== null && "slug" in entry
        ? String((entry as { slug: unknown }).slug)
        : `entry ${index + 1}`;

    for (const issue of parsed.error.issues) {
      const location = issue.path.length > 0 ? issue.path.join(".") : "entry";
      problems.push(`  ${file} → ${identity} → ${location}: ${issue.message}`);
    }
  });

  if (problems.length > 0) {
    throw new Error(
      `Invalid content:\n${problems.join("\n")}\n\nFix the entries above; the build is stopped on purpose.`,
    );
  }

  return results;
}

/* Validate the domain records too, even though pages use the typed literals. */
parseEntries("content/domains.ts", domainContentSchema as z.ZodType<DomainContent, unknown>, domains);

const allProjects = parseEntries("content/projects.ts", projectSchema, projects);
const allTeam = parseEntries("content/team.ts", teamMemberSchema, team);
const allLog = parseEntries("content/log.ts", logEntrySchema, log);
const allPublications = parseEntries("content/publications.ts", publicationSchema, publications);
const allEvents = parseEntries("content/events.ts", siteEventSchema, events);
const allCareers = parseEntries("content/careers.ts", careerRoleSchema, careers);

/* A missing MDX body is a build failure, not a 500 at runtime. */
for (const project of allProjects) {
  const bodyPath = path.join(process.cwd(), "content", project.bodyPath);
  if (!existsSync(bodyPath)) {
    throw new Error(
      `Invalid content: content/projects.ts → ${project.slug} → bodyPath: "${project.bodyPath}" does not exist.`,
    );
  }
}

const projectSlugs = new Set<string>();
for (const project of allProjects) {
  if (projectSlugs.has(project.slug)) {
    throw new Error(`Invalid content: duplicate project slug "${project.slug}" in content/projects.ts.`);
  }
  projectSlugs.add(project.slug);
}

const careerSlugs = new Set<string>();
for (const role of allCareers) {
  if (careerSlugs.has(role.slug)) {
    throw new Error(`Invalid content: duplicate role slug "${role.slug}" in content/careers.ts.`);
  }
  careerSlugs.add(role.slug);
}

const teamSlugs = new Set<string>();
for (const member of allTeam) {
  if (teamSlugs.has(member.slug)) {
    throw new Error(`Invalid content: duplicate team slug "${member.slug}" in content/team.ts.`);
  }
  teamSlugs.add(member.slug);
}

for (const project of allProjects) {
  for (const entry of project.team) {
    if (!teamSlugs.has(entry.memberSlug)) {
      throw new Error(
        `Invalid content: project "${project.slug}" lists team member "${entry.memberSlug}", who is not in content/team.ts.`,
      );
    }
  }
}

function byStartDate(a: Project, b: Project): number {
  return b.startedAt.localeCompare(a.startedAt);
}

export const projectsAll: readonly Project[] = [...allProjects].sort(byStartDate);

export const projectsVisible: readonly Project[] = (
  isProductionBuild
    ? projectsAll.filter((project) => project.visibility === "public")
    : [...projectsAll]
).sort(byStartDate);

export const teamAll: readonly TeamMember[] = allTeam;

/**
 * Draft profiles never render, in any environment: a person tile with TODO
 * fields is worse than no tile. Fill the fields, set visibility to "public".
 */
export const teamVisible: readonly TeamMember[] = allTeam.filter(
  (member) => member.visibility === "public",
);

export const careersAll: readonly CareerRole[] = allCareers;
export const careersOpen: readonly CareerRole[] = allCareers.filter(
  (role) => role.status === "open",
);
export const hasOpenRoles = careersOpen.length > 0;

export const logEntries: readonly LogEntry[] = sortByDateDesc(allLog);

export const publicationsAll: readonly Publication[] = sortByDateDesc([...allPublications]);

export const eventsUpcoming: readonly SiteEvent[] = [...allEvents].sort((a, b) =>
  a.date.localeCompare(b.date),
);

export function getProject(slug: string): Project | undefined {
  return projectsVisible.find((project) => project.slug === slug);
}

export function getProjectsInDomain(key: DomainKey): Project[] {
  return projectsVisible.filter((project) => project.domain === key);
}

/**
 * Home page: featured public projects first, otherwise the newest ones.
 * At launch there are none, and the empty state carries the invitation.
 */
export function getHighlightedProjects(limit = 3): Project[] {
  const featured = projectsVisible.filter((project) => project.featured);
  const source = featured.length > 0 ? featured : projectsVisible;
  return source.slice(0, limit);
}

export function getRelatedProjects(project: Project, limit = 3): Project[] {
  return projectsVisible
    .filter((candidate) => candidate.slug !== project.slug && candidate.domain === project.domain)
    .slice(0, limit);
}

export function getOpenProblems(domain?: DomainKey) {
  const source = domain ? projectsVisible.filter((project) => project.domain === domain) : projectsVisible;

  return source.flatMap((project) =>
    (project.openProblems ?? []).map((problem) => ({ ...problem, project })),
  );
}

export function getMember(slug: string): TeamMember | undefined {
  return teamVisible.find((member) => member.slug === slug);
}

export function getProjectTeam(project: Project) {
  return project.team.flatMap((entry) => {
    const member = teamAll.find((candidate) => candidate.slug === entry.memberSlug);
    return member ? [{ member, role: entry.role }] : [];
  });
}

export const teamGroups = [
  { key: "founders", label: "Founders", kinds: ["founder", "cofounder"] as const },
  { key: "core", label: "Core team", kinds: ["core"] as const },
  { key: "advisors", label: "Advisors", kinds: ["advisor"] as const },
  { key: "contributors", label: "Contributors", kinds: ["contributor"] as const },
].map((group) => ({
  ...group,
  members: teamVisible.filter((member) => (group.kinds as readonly string[]).includes(member.kind)),
}));

export const leadTeam = teamVisible.filter(
  (member) => member.kind === "founder" || member.kind === "cofounder",
);

export const otherTeam = teamVisible.filter(
  (member) => member.kind !== "founder" && member.kind !== "cofounder",
);

export const hasPublications = publicationsAll.length > 0;
export const hasEvents = eventsUpcoming.length > 0;
export const hasLog = logEntries.length > 0;
