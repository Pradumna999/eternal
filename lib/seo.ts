import { site } from "@/content/site";
import { absoluteUrl, communityUrl, contactEmail } from "@/lib/site";

export const SITE_LAST_UPDATED = "2026-12-24";

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Eternal Labs — Space, Science, and AI with the Next Generation",
  type: "image/png",
} as const;

export type SocialImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: string;
};

export function socialMetadata({
  title,
  description,
  path,
  type = "website",
  images = [DEFAULT_OG_IMAGE],
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  images?: readonly SocialImage[];
}) {
  const resolvedImages = [...images];

  return {
    openGraph: {
      type,
      siteName: site.name,
      locale: "en_GB",
      title,
      description,
      url: path,
      images: resolvedImages,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: resolvedImages,
    },
  };
}

export const FOUNDER_GITHUB_URL = "https://github.com/Pradumna999";
export const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/pradumna-s-989177344/";
export const ETERNAL_GITHUB_REPO_URL = "https://github.com/Pradumna999/eternal";

export const BROAD_DISCOVERY_KEYWORDS = [
  "eternal",
  "eternity",
  "eternal labs",
  "eternal ai",
  "eternal space",
  "infinite",
  "infinity",
  "infinite universe",
  "space",
  "cosmos",
  "universe",
  "stars",
  "beyond earth",
  "space exploration",
  "space technology",
  "astronomy",
  "astrophysics",
  "science",
  "scientific discovery",
  "open science",
  "scientific research",
  "materials",
  "materials discovery",
  "ai",
  "artificial intelligence",
  "machine learning",
  "deep learning",
  "future",
  "future of humanity",
  "humanity",
  "innovation",
  "young innovators",
  "next generation scientists",
  "student innovation",
  "independent research",
  "deep tech",
  "frontier technology",
  "Pradumna Singh",
  "Pradumna Singh Sachan",
  "Pradumna999",
] as const;

export const GLOBAL_SEO_KEYWORDS: string[] = [
  ...BROAD_DISCOVERY_KEYWORDS,
  "Pradumna Singh Eternal Labs",
  "Eternity Labs",
  "Astral satellite conjunction screening",
  "LoRA quantization repair research",
  "Chronos Earth observation",
  "Kepler exoplanet discovery",
  "Hubble Space Telescope data",
  "Martian terrain analysis",
  "computational materials science",
  "crystal structure prediction",
  "learned interatomic potentials",
  "scientific research tools",
  "independent AI research lab",
  "student research fellowship",
  "remote science and AI careers",
];

export type FaqItem = {
  readonly question: string;
  readonly answer: string;
};

export function founderEntity(includeContext = false) {
  return {
    ...(includeContext ? { "@context": "https://schema.org" } : {}),
    "@type": "Person",
    "@id": absoluteUrl("/team#pradumna"),
    name: "Pradumna Singh",
    alternateName: ["Pradumna", "Pradumna Singh Sachan", "Pradumna999"],
    jobTitle: "Founder & Independent Researcher",
    description:
      "Pradumna Singh is the founder of Eternal Labs, an independent builder, problem solver, and researcher working across Space Technology, Science & Materials Discovery, and Artificial Intelligence. He built Astral (hybrid neural-physics satellite close-approach triage), conducted per-fact LLM quantization and LoRA repair research, leads Chronos, and created Eternal Labs as a collaborative platform for young innovative minds.",
    url: absoluteUrl("/team#pradumna"),
    mainEntityOfPage: absoluteUrl("/team#pradumna"),
    sameAs: [FOUNDER_GITHUB_URL, FOUNDER_LINKEDIN_URL],
    worksFor: { "@id": absoluteUrl("/#organization") },
    affiliation: { "@id": absoluteUrl("/#organization") },
    knowsAbout: [
      "Space Technology",
      "Space Exploration & Astronomy",
      "Orbital Mechanics & Conjunction Screening",
      "Astral Satellite Triage System",
      "LLM Quantization & LoRA Repair",
      "Earth Observation & Chronos Change Detection",
      "Kepler & Hubble Space Telescope Data",
      "Exoplanet Discovery",
      "Martian Terrain Analysis",
      "Computational Materials Discovery",
      "Scientific Research Tools",
      "Artificial Intelligence & Machine Learning",
      "Deep Tech & Open Science",
    ],
  };
}

export function organizationEntity(includeContext = false) {
  const orgLinks = [ETERNAL_GITHUB_REPO_URL, ...(communityUrl ? [communityUrl] : [])];

  return {
    ...(includeContext ? { "@context": "https://schema.org" } : {}),
    "@type": ["Organization", "ResearchOrganization"],
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    alternateName: ["Eternal", "Eternity Labs", "Eternal Labs AI", "Eternal Space"],
    slogan: "Space, Science, and AI for an infinite human horizon.",
    url: absoluteUrl("/"),
    email: contactEmail,
    description:
      "Eternal Labs is an independent research organization and collaborative platform founded by Pradumna Singh, advancing Space Technology, Science & Materials Discovery, and Artificial Intelligence toward an infinite cosmic horizon with the next generation of young innovators.",
    founder: { "@id": absoluteUrl("/team#pradumna") },
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon.svg"),
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "recruitment",
        email: contactEmail,
        availableLanguage: ["English"],
      },
    ],
    knowsAbout: [
      "Eternal Labs",
      "Space",
      "Cosmos & Universe",
      "Space Technology",
      "Astronomy & Astrophysics",
      "Orbital Mechanics & Conjunction Screening",
      "Kepler & Hubble Space Telescope Data",
      "Exoplanet Discovery",
      "Martian Terrain Analysis",
      "Materials Discovery & Crystal Structure Prediction",
      "Physics, Mathematics & Quantum Science",
      "Scientific Research Tools",
      "Artificial Intelligence & Machine Learning",
      "Quantization & LoRA Evaluation",
      "Open Science & Youth Innovation",
    ],
    sameAs: orgLinks,
  };
}

export function websiteEntity(includeContext = false) {
  return {
    ...(includeContext ? { "@context": "https://schema.org" } : {}),
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: site.name,
    alternateName: ["Eternal", "Eternal Labs AI", "Eternal Space & AI"],
    url: absoluteUrl("/"),
    description: site.description,
    publisher: { "@id": absoluteUrl("/#organization") },
    inLanguage: "en-GB",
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
