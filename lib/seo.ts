import { site } from "@/content/site";
import { absoluteUrl, communityUrl, contactEmail } from "@/lib/site";

export const SITE_LAST_UPDATED = "2026-12-17";

export type FaqItem = {
  readonly question: string;
  readonly answer: string;
};

export function founderEntity(includeContext = false) {
  return {
    ...(includeContext ? { "@context": "https://schema.org" } : {}),
    "@type": "Person",
    "@id": absoluteUrl("/#founder"),
    name: "Pradumna Singh",
    alternateName: "Pradumna",
    jobTitle: "Founder & Independent Researcher",
    description:
      "Pradumna Singh is the founder of Eternal Labs, an independent builder, problem solver, and researcher working across Space Technology, Science & Materials Discovery, and Artificial Intelligence. He built Astral (hybrid neural-physics satellite close-approach triage), conducted per-fact LLM quantization and LoRA repair research, and created Eternal Labs as a collaborative platform for young innovative minds.",
    url: absoluteUrl("/team#pradumna"),
    worksFor: { "@id": absoluteUrl("/#organization") },
    knowsAbout: [
      "Space Technology",
      "Orbital Mechanics & Conjunction Screening",
      "Astral Satellite Triage System",
      "LLM Quantization & LoRA Repair",
      "Earth Observation & Chronos Change Detection",
      "Kepler & Hubble Space Telescope Data",
      "Exoplanet Discovery",
      "Martian Terrain Analysis",
      "Computational Materials Discovery",
      "Artificial Intelligence & Machine Learning",
    ],
  };
}

export function organizationEntity(includeContext = false) {
  return {
    ...(includeContext ? { "@context": "https://schema.org" } : {}),
    "@type": ["Organization", "ResearchOrganization"],
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    url: absoluteUrl("/"),
    email: contactEmail,
    description:
      "Eternal Labs is an independent research organization and collaborative platform founded by Pradumna Singh, advancing Space Technology, Science & Materials Discovery, and Artificial Intelligence with the next generation of young innovators.",
    founder: { "@id": absoluteUrl("/#founder") },
    knowsAbout: [
      "Space Technology",
      "Orbital Mechanics & Conjunction Screening",
      "Kepler & Hubble Space Telescope Data",
      "Exoplanet Discovery",
      "Martian Terrain Analysis",
      "Materials Discovery & Crystal Structure Prediction",
      "Scientific Research Tools",
      "Artificial Intelligence & Machine Learning",
      "Quantization & LoRA Evaluation",
    ],
    ...(communityUrl ? { sameAs: [communityUrl] } : {}),
  };
}

export function breadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
