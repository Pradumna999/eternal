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
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: absoluteUrl("/"),
  description: site.description,
  ...(communityUrl ? { sameAs: [communityUrl] } : {}),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }}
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
