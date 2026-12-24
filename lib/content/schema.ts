import { z } from "zod";
import { domainKeys, type DomainKey } from "@/content/domains";
import { projectStatuses } from "@/lib/content/status";

/**
 * Content schemas.
 *
 * Everything under /content is validated here, once, at build time. A
 * malformed entry throws with the file and entry named, so the build stops
 * with a message that points at the problem instead of a stack trace.
 */

export const logKinds = ["milestone", "publication", "recognition", "event"] as const;

function isRealDate(value: string): boolean {
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "must be an ISO date like 2026-10-01")
  .refine(isRealDate, "is not a real calendar date");

const isoDateTime = z
  .string()
  .refine((value) => !Number.isNaN(Date.parse(value)), "must be an ISO date or date-time");

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "must be lowercase words separated by single hyphens");

const nonEmpty = z.string().trim().min(1, "must not be empty");

const domainKey = z.custom<DomainKey>(
  (value) => typeof value === "string" && (domainKeys as readonly string[]).includes(value),
  { message: `must be one of: ${domainKeys.join(", ")}. Add new domains in content/domains.ts first.` },
);

const url = z.url("must be a full URL, including https://");

/* Domains ------------------------------------------------------------ */
export const domainContentSchema = z.object({
  key: z.string().min(1),
  path: slug,
  name: nonEmpty,
  shortName: nonEmpty,
  emphasis: z.enum(["primary", "secondary", "tertiary"]),
  roleLabel: nonEmpty,
  tagline: nonEmpty,
  summary: nonEmpty,
  illustration: z.enum(["orbit", "light-curve", "lattice"]),
  highlights: z.array(nonEmpty).min(1),
  intro: z.array(nonEmpty).min(1).max(4),
  focus: z
    .array(z.object({ title: nonEmpty, body: nonEmpty }))
    .min(1)
    .optional(),
  sections: z
    .array(z.object({ title: nonEmpty, body: nonEmpty }))
    .min(1)
    .optional(),
  caveat: nonEmpty.optional(),
  dataHeading: nonEmpty,
  dataNote: nonEmpty,
  dataSources: z
    .array(z.object({ name: nonEmpty, url, note: z.string().optional() }))
    .min(1),
  invitation: nonEmpty,
});

/* Projects ----------------------------------------------------------- */
export const projectVisuals = ["conjunction", "quantization", "change", "amorphous"] as const;

export const projectSchema = z.object({
  slug,
  title: nonEmpty,
  summary: z.string().trim().min(12).max(180),
  domain: domainKey,
  subdomain: z.enum(["ai-for-science", "core-ai"]).optional(),
  status: z.enum(projectStatuses),
  visibility: z.enum(["draft", "public"]),
  featured: z.boolean().optional(),
  startedAt: isoDate,
  tags: z.array(nonEmpty).default([]),
  heroImage: z
    .object({
      src: nonEmpty,
      alt: nonEmpty,
      credit: z.string().optional(),
    })
    .optional(),
  visual: z.enum(projectVisuals).optional(),
  team: z
    .array(z.object({ memberSlug: slug, role: nonEmpty }))
    .default([]),
  links: z
    .object({
      repo: url.optional(),
      paper: url.optional(),
      demo: url.optional(),
      dataset: url.optional(),
    })
    .optional(),
  stack: z.array(nonEmpty).optional(),
  dataSources: z.array(z.object({ name: nonEmpty, url })).optional(),
  openProblems: z
    .array(z.object({ title: nonEmpty, description: nonEmpty }))
    .optional(),
  updates: z
    .array(z.object({ date: isoDate, title: nonEmpty, body: nonEmpty }))
    .optional(),
  bodyPath: z.string().regex(/^projects\/[a-z0-9-]+\.mdx$/, "must be projects/<slug>.mdx"),
});

/* Team --------------------------------------------------------------- */
export const teamMemberSchema = z.object({
  slug,
  name: nonEmpty,
  role: nonEmpty,
  kind: z.enum(["founder", "cofounder", "core", "advisor", "contributor"]),
  bio: nonEmpty,
  photo: z.object({ src: nonEmpty, alt: nonEmpty }).optional(),
  domains: z.array(domainKey).default([]),
  links: z
    .object({
      github: url.optional(),
      linkedin: url.optional(),
      scholar: url.optional(),
      site: url.optional(),
    })
    .optional(),
  joinedAt: isoDate.optional(),
  visibility: z.enum(["draft", "public"]).default("public"),
});

/* Log ---------------------------------------------------------------- */
export const logEntrySchema = z.object({
  date: isoDate,
  kind: z.enum(logKinds),
  title: nonEmpty,
  description: nonEmpty,
  link: z.string().optional(),
});

/* Careers ------------------------------------------------------------ */
export const careerTracks = [
  "leadership",
  "research",
  "engineering",
  "analytics",
  "community",
  "students",
] as const;

export const careerRoleSchema = z.object({
  slug,
  title: nonEmpty,
  area: nonEmpty,
  track: z.enum(careerTracks).default("engineering"),
  location: nonEmpty,
  commitment: nonEmpty,
  openings: z.number().int().min(1).max(25).default(1),
  backgrounds: z.array(nonEmpty).optional(),
  summary: z.string().trim().min(12).max(320),
  responsibilities: z.array(nonEmpty).min(2).max(6),
  requirements: z.array(nonEmpty).min(2).max(6),
  status: z.enum(["open", "closed"]).default("open"),
});

/* Publications ------------------------------------------------------- */
export const publicationSchema = z.object({
  slug,
  title: nonEmpty,
  authors: z
    .array(
      z.union([
        z.object({ memberSlug: slug }),
        z.object({ name: nonEmpty }),
        z.object({ memberSlug: slug, name: nonEmpty }),
      ]),
    )
    .min(1),
  date: isoDate,
  venue: nonEmpty,
  kind: z.enum(["paper", "preprint", "note"]),
  abstract: nonEmpty,
  links: z
    .object({
      doi: url.optional(),
      arxiv: url.optional(),
      pdf: url.optional(),
      code: url.optional(),
    })
    .optional(),
});

/* Events ------------------------------------------------------------- */
export const siteEventSchema = z.object({
  slug,
  title: nonEmpty,
  date: isoDateTime,
  topic: nonEmpty,
  speaker: nonEmpty,
  registrationUrl: url.optional(),
  status: z.enum(["announced", "open", "past"]),
});

export type Project = z.infer<typeof projectSchema>;
export type ProjectVisualKind = (typeof projectVisuals)[number];
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type LogEntry = z.infer<typeof logEntrySchema>;
export type CareerRole = z.infer<typeof careerRoleSchema>;
export type Publication = z.infer<typeof publicationSchema>;
export type SiteEvent = z.infer<typeof siteEventSchema>;
export type DomainContent = z.infer<typeof domainContentSchema>;
