/**
 * People.
 *
 * Founders and co-founders render larger, then core members, advisors and
 * contributors. A person with `visibility: "draft"` is hidden from every
 * environment until their details are filled in.
 */
export const team = [
  {
    slug: "pradumna",
    name: "Pradumna",
    role: "Founder",
    kind: "founder",
    bio: "An ambitious, highly technical builder who loves solving problems and cares more about the work than the pitch. His interests sit where AI, space and science meet, and Eternal Labs is where he is turning that into a lab.",
    domains: ["ai-ml", "space"],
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
