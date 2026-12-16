import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StarField } from "@/components/sky/star-field";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
  preload: true,
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
  preload: true,
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl + "/"),
  title: {
    default: `${site.name} — Space Technology, Science & Materials Discovery, and AI`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "Pradumna", url: siteUrl }, { name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "Science & Technology",
  keywords: [
    "Eternal Labs",
    "space technology startup",
    "astronomy data science",
    "Kepler exoplanet discovery",
    "Hubble Space Telescope data",
    "Martian terrain analysis",
    "orbital conjunction screening",
    "satellite tracking software",
    "Earth observation change detection",
    "materials discovery AI",
    "computational materials science",
    "crystal structure prediction",
    "learned interatomic potentials",
    "scientific research tools",
    "independent AI research lab",
    "machine learning models",
    "AI for space and science",
    "LoRA quantization repair",
    "student research fellowship",
    "remote STEM careers",
    "aerospace engineering jobs",
    "AI ML engineer roles",
    "global scientific collaboration",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — Space Technology, Science & Materials Discovery, and AI`,
    description: site.description,
    url: "/",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Space, Science & AI`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#070A14",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="sky" aria-hidden="true">
          <StarField />
        </div>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
