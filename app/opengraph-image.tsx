import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = "Eternal Labs — our future is bigger than one planet";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function font(file: string): Promise<Buffer> {
  return readFile(path.join(process.cwd(), "app", "fonts", file));
}

export default async function OpenGraphImage() {
  const [display, sans] = await Promise.all([
    font("Newsreader-Regular.woff"),
    font("HankenGrotesk-Medium.woff"),
  ]);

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
          padding: "68px 72px 60px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#ECE8DF",
            fontSize: 26,
            fontFamily: "Hanken",
          }}
        >
          <div style={{ width: 15, height: 15, border: "1px solid rgba(236,232,223,0.32)" }} />
          Eternal Labs
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              fontFamily: "Newsreader",
              fontSize: 78,
              lineHeight: 1.01,
              letterSpacing: "-0.025em",
              color: "#ECE8DF",
              maxWidth: 900,
            }}
          >
            Our future is bigger than one planet.
          </div>
          <div
            style={{
              fontFamily: "Hanken",
              fontSize: 27,
              lineHeight: 1.4,
              color: "#98A0B3",
              maxWidth: 720,
            }}
          >
            {site.tagline}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 150,
            background: "linear-gradient(to top, rgba(74,127,181,0.55), rgba(74,127,181,0))",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 26,
            height: 1,
            background: "rgba(236,232,223,0.22)",
          }}
        />
        <div style={{ position: "absolute", right: 74, bottom: 40, width: 6, height: 6, background: "#C9A45C" }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: display, style: "normal", weight: 400 },
        { name: "Hanken", data: sans, style: "normal", weight: 500 },
      ],
    },
  );
}
