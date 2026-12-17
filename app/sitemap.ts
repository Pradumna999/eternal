import type { MetadataRoute } from "next";
import { domains } from "@/content/domains";
import { projectsVisible } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes: { path: string; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/careers", changeFrequency: "weekly", priority: 0.95 },
    { path: "/projects", changeFrequency: "weekly", priority: 0.9 },
    ...domains.map((domain) => ({
      path: `/${domain.path}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...projectsVisible.map((project) => ({
      path: `/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/community", changeFrequency: "weekly", priority: 0.8 },
    { path: "/research", changeFrequency: "weekly", priority: 0.8 },
    { path: "/team", changeFrequency: "monthly", priority: 0.75 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.75 },
    { path: "/privacy", changeFrequency: "monthly", priority: 0.4 },
    { path: "/terms", changeFrequency: "monthly", priority: 0.4 },
  ];

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  }));
}
