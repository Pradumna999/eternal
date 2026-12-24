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
    name: "Pradumna Singh",
    role: "Founder & Independent Researcher",
    kind: "founder",
    bio: "Founder of Eternal Labs. An independent builder, problem solver, and researcher working across Space Technology, Science, and Artificial Intelligence. He built Astral for neural-physics satellite close-approach triage, authored the per-fact study on whether LoRA repairs quantization damage, and leads Chronos — building platforms where the next generation of minds can collaborate on real breakthroughs.",
    domains: ["ai-ml", "space"],
    links: {
      github: "https://github.com/Pradumna999",
      linkedin: "https://www.linkedin.com/in/pradumna-s-989177344/",
    },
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
