/**
 * Projects.
 *
 * Seed entries are deliberately `draft`: they are excluded from production
 * builds until the founder changes `visibility` to "public". Drafts have a
 * one-line summary only, because details may need filing before disclosure.
 */
export const projects = [
  {
    slug: "astral",
    title: "Astral",
    summary: "Detecting close approaches between satellites before they become collisions.",
    domain: "space",
    status: "in-development",
    visibility: "draft",
    startedAt: "2026-10-01",
    tags: ["orbit determination", "conjunction screening"],
    team: [{ memberSlug: "pradumna", role: "Lead" }],
    bodyPath: "projects/astral.mdx",
  },
  {
    slug: "q-scout",
    title: "Q-Scout",
    summary: "Forecasting calibration drift in quantum hardware before experiments degrade.",
    domain: "ai-ml",
    subdomain: "ai-for-science",
    status: "in-development",
    visibility: "draft",
    startedAt: "2026-11-01",
    tags: ["calibration", "time series"],
    team: [{ memberSlug: "pradumna", role: "Lead" }],
    bodyPath: "projects/q-scout.mdx",
  },
] as const;
