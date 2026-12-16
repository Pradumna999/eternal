import type { Metadata } from "next";
import { CommunitySection } from "@/components/home/community-section";
import { DomainBands } from "@/components/home/domain-bands";
import { Hero } from "@/components/home/hero";
import { JoinSection } from "@/components/home/join-section";
import { LogSection } from "@/components/home/log-section";
import { MissionSection } from "@/components/home/mission-section";
import { ProjectsPreview } from "@/components/home/projects-preview";
import { TeamSection } from "@/components/home/team-section";
import { VisionSection } from "@/components/home/vision-section";
import { AscentScroll } from "@/components/scroll/ascent-scroll";
import { Sky } from "@/components/sky/sky";
import { site } from "@/content/site";
import { absoluteUrl, communityUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description: site.description,
  keywords: [
    "Eternal Labs",
    "space technology",
    "Kepler and Hubble astronomy",
    "exoplanet detection AI",
    "Martian terrain analysis",
    "orbital safety software",
    "materials discovery",
    "scientific research tools",
    "independent AI research",
    "remote science and AI careers",
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ResearchOrganization"],
      "@id": absoluteUrl("/#organization"),
      name: site.name,
      url: absoluteUrl("/"),
      description: site.description,
      founder: {
        "@type": "Person",
        name: "Pradumna",
      },
      knowsAbout: [
        "Space Technology",
        "Orbital Mechanics & Conjunction Screening",
        "Kepler & Hubble Space Telescope Data",
        "Exoplanet Discovery",
        "Martian Terrain Analysis",
        "Materials Discovery",
        "Crystal Structure Prediction",
        "Scientific Research Tools",
        "Artificial Intelligence & Machine Learning",
      ],
      ...(communityUrl ? { sameAs: [communityUrl] } : {}),
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: site.name,
      url: absoluteUrl("/"),
      description: site.description,
      publisher: { "@id": absoluteUrl("/#organization") },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Sky />
      <AscentScroll />
      <div data-ascent-zone>
        <Hero />
        <VisionSection />
      </div>
      <MissionSection />
      <DomainBands />
      <ProjectsPreview />
      <LogSection />
      <CommunitySection />
      <TeamSection />
      <JoinSection />
    </>
  );
}
