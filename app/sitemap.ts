import type { MetadataRoute } from "next";
import { domains } from "@/content/domains";
import { projectsVisible } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    "/",
    "/projects",
    "/careers",
    ...domains.map((domain) => `/${domain.path}`),
    "/research",
    "/community",
    "/team",
    "/about",
    "/contact",
    ...projectsVisible.map((project) => `/projects/${project.slug}`),
  ];

  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
