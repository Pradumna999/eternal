import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono, Newsreader } from "next/font/google";
import Script from "next/script";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StarField } from "@/components/sky/star-field";
import { site } from "@/content/site";
import {
  DEFAULT_OG_IMAGE,
  GLOBAL_SEO_KEYWORDS,
  organizationEntity,
  websiteEntity,
} from "@/lib/seo";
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

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

const defaultTitle = "Space, Science & AI Research Lab for Youth — Eternal Labs";
const defaultDescription =
  "Eternal Labs, founded by Pradumna Singh, advances Space, Materials Discovery, and AI with young innovators worldwide. Explore projects or join a team today.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl + "/"),
  title: {
    default: defaultTitle,
    template: `%s — ${site.name}`,
  },
  description: defaultDescription,
  applicationName: site.name,
  authors: [{ name: "Pradumna Singh", url: `${siteUrl}/team#pradumna` }, { name: site.name, url: siteUrl }],
  creator: "Pradumna Singh",
  publisher: site.name,
  category: "Science & Technology",
  keywords: GLOBAL_SEO_KEYWORDS,
  alternates: { canonical: "/" },
  ...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
  openGraph: {
    type: "website",
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    locale: "en_GB",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [DEFAULT_OG_IMAGE],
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
  appleWebApp: {
    capable: true,
    title: site.name,
    statusBarStyle: "black-translucent",
  },
};

const siteGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [organizationEntity(false), websiteEntity(false)],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphJsonLd) }}
        />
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
        {gaMeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', ${JSON.stringify(gaMeasurementId)});`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
