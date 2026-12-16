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
    bio: "Founder of Eternal Labs. A relentless builder whose heart lives where AI, space, and scientific discovery collide. Having proven early prototypes across orbital triage and AI reliability, he is now gathering an intellectual army of young students, researchers, and founders worldwide to build technology that uplifts humanity.",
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
