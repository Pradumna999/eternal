import { domains } from "@/content/domains";
import { projectsVisible } from "@/lib/content";
import { DEFAULT_OG_IMAGE, SITE_LAST_UPDATED } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

type SitemapEntry = {
  path: string;
  title: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
  image: string;
  imageTitle: string;
};

function latestDate(dates: readonly (string | undefined)[], fallback: string): string {
  const valid = dates.filter((date): date is string => Boolean(date)).sort();
  return valid[valid.length - 1] ?? fallback;
}

function projectLastModified(
  updates: readonly { date: string }[] | undefined,
  startedAt: string,
): string {
  return latestDate((updates ?? []).map((update) => update.date), startedAt);
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const defaultImage = absoluteUrl(DEFAULT_OG_IMAGE.url);
  const defaultImageTitle = "Eternal Labs — Space, Science, and AI with the Next Generation";

  const entries: SitemapEntry[] = [
    {
      path: "/",
      title: "Eternal Labs — Space, Science & AI Research Lab for Youth",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1.0,
      image: defaultImage,
      imageTitle: defaultImageTitle,
    },
    {
      path: "/careers",
      title: "Space, Science & AI Careers for Youth — Eternal Labs",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.95,
      image: defaultImage,
      imageTitle: defaultImageTitle,
    },
    {
      path: "/contact",
      title: "Apply & Collaborate with Eternal Labs",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
      image: defaultImage,
      imageTitle: defaultImageTitle,
    },
    {
      path: "/projects",
      title: "Open Space, AI & Science Projects — Eternal Labs",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      image: defaultImage,
      imageTitle: defaultImageTitle,
    },
    ...domains.map((domain): SitemapEntry => {
      const domainProjects = projectsVisible.filter((project) => project.domain === domain.key);
      return {
        path: `/${domain.path}`,
        title: `${domain.name} — Eternal Labs`,
        lastModified: latestDate(
          [
            ...domainProjects.map((project) =>
              projectLastModified(project.updates, project.startedAt ?? SITE_LAST_UPDATED),
            ),
            SITE_LAST_UPDATED,
          ],
          SITE_LAST_UPDATED,
        ),
        changeFrequency: "weekly",
        priority: 0.9,
        image: defaultImage,
        imageTitle: defaultImageTitle,
      };
    }),
    ...projectsVisible.map((project): SitemapEntry => {
      const description = `${project.title}: ${project.summary}`;
      return {
        path: `/projects/${project.slug}`,
        title: `${project.title} — Eternal Labs`,
        lastModified: latestDate(
          [
            projectLastModified(project.updates, project.startedAt ?? SITE_LAST_UPDATED),
            SITE_LAST_UPDATED,
          ],
          SITE_LAST_UPDATED,
        ),
        changeFrequency: "monthly",
        priority: project.status === "proposed" ? 0.8 : 0.85,
        image: absoluteUrl(`/projects/${project.slug}/opengraph-image`),
        imageTitle: description,
      };
    }),
    {
      path: "/research",
      title: "Independent AI, Space & Materials Research — Eternal Labs",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.85,
      image: defaultImage,
      imageTitle: defaultImageTitle,
    },
    {
      path: "/about",
      title: "About Eternal Labs & Founder Pradumna Singh",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
      image: defaultImage,
      imageTitle: defaultImageTitle,
    },
    {
      path: "/community",
      title: "Global Science, Space & AI Youth Community — Eternal Labs",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.75,
      image: defaultImage,
      imageTitle: defaultImageTitle,
    },
    {
      path: "/team",
      title: "Pradumna Singh & Eternal Labs Founding Team",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
      image: defaultImage,
      imageTitle: defaultImageTitle,
    },
    {
      path: "/privacy",
      title: "Privacy Policy — Eternal Labs",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
      image: defaultImage,
      imageTitle: defaultImageTitle,
    },
    {
      path: "/terms",
      title: "Terms of Use & Attribution — Eternal Labs",
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
      image: defaultImage,
      imageTitle: defaultImageTitle,
    },
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries
  .map(
    (entry) => `<url>
<loc>${escapeXml(absoluteUrl(entry.path))}</loc>
<lastmod>${escapeXml(entry.lastModified)}</lastmod>
<changefreq>${entry.changeFrequency}</changefreq>
<priority>${entry.priority.toFixed(1)}</priority>
<image:image>
<image:loc>${escapeXml(entry.image)}</image:loc>
<image:title>${escapeXml(entry.imageTitle)}</image:title>
</image:image>
</url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
