/**
 * People.
 *
 * Founders and co-founders render larger, then core members, advisors and
 * contributors. A person with `visibility: "draft"` is hidden from production
 * builds until their details are filled in.
 *
 * TODO (founder): replace the marked TODO fields below with real content
 * before the site goes live. Nothing here should ship as-is except by choice.
 */
export const team = [
  {
    slug: "ernest",
    name: "Ernest",
    role: "Founder",
    kind: "founder",
    bio: "TODO: surname, and two sentences on what you work on and why Eternal Labs exists. Replace this text in content/team.ts.",
    domains: [],
    visibility: "public",
  },
  {
    slug: "co-founder",
    name: "TODO: full name",
    role: "Co-founder",
    kind: "cofounder",
    bio: "TODO: two sentences on this person's work and what they are building at Eternal Labs.",
    domains: [],
    visibility: "draft",
  },
] as const;
