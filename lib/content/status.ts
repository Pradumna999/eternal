/**
 * Project status vocabulary. Kept free of Node or validation imports so client
 * components can use it without pulling the content loader into the browser
 * bundle.
 */
export const projectStatuses = [
  "idea",
  "proposed",
  "in-development",
  "active",
  "published",
  "archived",
] as const;

export type ProjectStatus = (typeof projectStatuses)[number];

export const statusLabels: Record<ProjectStatus, string> = {
  idea: "Idea",
  proposed: "Proposed \u00b7 Future scope",
  "in-development": "In development",
  active: "Active",
  published: "Published",
  archived: "Archived",
};
