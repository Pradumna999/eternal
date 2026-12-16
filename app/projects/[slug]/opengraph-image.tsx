import { ImageResponse } from "next/og";
import { getFontBytes } from "@/app/fonts/font-data";
import { getDomainByKey } from "@/content/domains";
import { getProject, projectsVisible } from "@/lib/content";
import { statusLabels } from "@/lib/content/status";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsVisible.map((project) => ({ slug: project.slug }));
}

export const alt = "An Eternal Labs project record";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  const display = getFontBytes("Newsreader-Regular.woff");
  const sans = getFontBytes("HankenGrotesk-Medium.woff");
  const mono = getFontBytes("IBMPlexMono-Regular.woff");

  if (!project) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            background: "#070A14",
            color: "#ECE8DF",
            fontSize: 56,
            fontFamily: "Newsreader",
            padding: 72,
          }}
        >
          Eternal Labs
        </div>
      ),
      {
        ...size,
        fonts: [{ name: "Newsreader", data: display, style: "normal", weight: 400 }],
      },
    );
  }

  const domain = getDomainByKey(project.domain);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070A14",
          padding: "64px 72px 56px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#ECE8DF", fontSize: 24, fontFamily: "Hanken" }}>
            <div style={{ width: 14, height: 14, border: "1px solid rgba(236,232,223,0.32)" }} />
            Eternal Labs
          </div>
          <div style={{ fontFamily: "Plex", fontSize: 20, color: "#98A0B3", letterSpacing: "-0.01em" }}>
            {project.slug}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontFamily: "Newsreader",
              fontSize: 92,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: "#ECE8DF",
              maxWidth: 920,
            }}
          >
            {project.title}
          </div>
          <div
            style={{
              fontFamily: "Hanken",
              fontSize: 29,
              lineHeight: 1.4,
              color: "#98A0B3",
              maxWidth: 820,
            }}
          >
            {project.summary}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: "Hanken", fontSize: 22, color: "#98A0B3" }}>
          <div style={{ width: 6, height: 6, background: "#C9A45C" }} />
          <div>{statusLabels[project.status]}</div>
          <div style={{ width: 1, height: 18, background: "rgba(236,232,223,0.2)" }} />
          <div>{domain?.name ?? project.domain}</div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 110,
            background: "linear-gradient(to top, rgba(74,127,181,0.42), rgba(74,127,181,0))",
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: display, style: "normal", weight: 400 },
        { name: "Hanken", data: sans, style: "normal", weight: 500 },
        { name: "Plex", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
