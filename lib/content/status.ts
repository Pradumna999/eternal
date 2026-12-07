/**
 * Project status vocabulary. Kept free of Node or validation imports so client
 * components can use it without pulling the content loader into the browser
 * bundle.
 */
export const projectStatuses = [
  "idea",
  "in-development",
  "active",
  "published",
  "archived",
] as const;

export type ProjectStatus = (typeof projectStatuses)[number];

export const statusLabels: Record<ProjectStatus, string> = {
  idea: "Idea",
  "in-development": "In development",
  active: "Active",
  published: "Published",
  archived: "Archived",
};
