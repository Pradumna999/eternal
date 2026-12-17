/**
 * Domains are data.
 *
 * Eternal Labs is structured around two main frontiers — Space Technology
 * and Science (materials discovery & research tools) — powered and united by
 * our AI & Machine Learning core, which both drives applied models across
 * those domains and conducts independent foundational AI/ML research.
 */
export const domains = [
  {
    key: "space",
    path: "space-tech",
    name: "Space Technology",
    shortName: "Space",
    emphasis: "primary",
    roleLabel: "Main Frontier · 01",
    tagline: "From orbital highways to exoplanets and Martian terrain.",
    summary:
      "Space at Eternal Labs spans both near-Earth protection and deep cosmic discovery: reading Kepler and Hubble telescope archives, discovering exoplanets, analyzing Martian terrain, and engineering orbital safety and Earth-observation software.",
    illustration: "orbit",
    highlights: ["Kepler & Hubble", "Exoplanet Search", "Martian Terrain", "Orbital Safety"],
    intro: [
      "Space is far bigger than tracking satellites in Earth orbit. Humanity is surrounded by cosmic archives from missions like Kepler and the Hubble Space Telescope, high-resolution surface imagery of Mars, and live orbital telemetry — oceans of scientific truth waiting for sharper software and custom models.",
      "Inside Eternal Labs, Space Technology brings orbital engineers, astrophysicists, planetary scientists, and AI builders together: from protecting active spacecraft with Astral and decoding Earth imagery with Chronos, to hunting exoplanet transits and modeling Martian terrains for future exploration.",
    ],
    focus: [
      {
        title: "Cosmic archives, Kepler & Hubble data",
        body: "Decades of space-telescope observations sit in public archives like MAST and the NASA Exoplanet Archive. We build models and pipelines to isolate faint signals, clean stellar and instrument noise, and turn raw cosmic photons into new discoveries.",
      },
      {
        title: "Exoplanet discovery & characterization",
        body: "A world crossing its star dims light by a fraction of a percent. We build detection and validation models on Kepler and follow-on transit data to separate genuine exoplanets from stellar variability and instrumental drift.",
      },
      {
        title: "Martian terrain analysis & planetary models",
        body: "Understanding Mars demands reading its surface at scale — craters, ridges, dust, and geological formations. We work on terrain-analysis models and planetary mapping software that turn raw Mars imagery into structured scientific insight.",
      },
      {
        title: "Orbital safety & Earth observation",
        body: "Through Astral and Chronos, we combine orbital mechanics with neural triage to guard crowded orbits and extract genuine planetary change from satellite imagery.",
      },
    ],
    dataHeading: "Cosmic & orbital archives we build from",
    dataNote:
      "Public scientific archives and open-source foundations. Eternal Labs is independent and unaffiliated with these organisations; we honour the openness that makes global discovery possible.",
    dataSources: [
      { name: "MAST (Hubble & Kepler Archives)", url: "https://mast.stsci.edu" },
      { name: "NASA Exoplanet Archive", url: "https://exoplanetarchive.ipac.caltech.edu" },
      { name: "NASA Planetary Data System (Mars & Planetary)", url: "https://pds.nasa.gov" },
      { name: "NASA Open Data Portal", url: "https://data.nasa.gov" },
      { name: "NASA Earthdata", url: "https://www.earthdata.nasa.gov" },
      { name: "JPL Horizons", url: "https://ssd.jpl.nasa.gov/horizons/" },
      { name: "ESA Space Safety", url: "https://www.esa.int/Space_Safety" },
      { name: "CelesTrak", url: "https://celestrak.org" },
    ],
    invitation:
      "Whether you work on Kepler light curves, Hubble archives, Martian terrain vision, orbital mechanics, or flight software — step into a structured role on our Space frontier.",
  },
  {
    key: "materials",
    path: "materials",
    name: "Science and Materials Discovery",
    shortName: "Science",
    emphasis: "secondary",
    roleLabel: "Main Frontier · 02",
    tagline: "Materials discovery, computation, and the research tools science needs.",
    summary:
      "Every leap in energy, medicine, and spaceflight rests on new matter and better instruments. We combine physics, mathematics, and computation to discover novel materials and build open research tools that accelerate scientific teams worldwide.",
    illustration: "lattice",
    highlights: ["Materials Discovery", "Crystal Prediction", "Research Tools", "Quantum Potentials"],
    intro: [
      "For centuries, discovering a breakthrough material meant decades of slow trial and fortunate accidents. Physics-grounded computation changes the order: model atomic stability, predict crystal structures, rank the strongest candidates, and guide laboratories straight to what matters.",
      "Alongside computational materials discovery, we build practical scientific research tools — software for dataset curation, reproducible simulation workflows, and calibration diagnostics — so independent and academic researchers everywhere can do world-class science without institutional gatekeeping.",
    ],
    focus: [
      {
        title: "Crystal structure prediction",
        body: "Mapping how atoms arrange themselves under extreme temperatures and pressures, ranking promising candidates for clean energy, next-generation electronics, and radiation-hardened aerospace structures.",
      },
      {
        title: "Learned interatomic potentials",
        body: "Bridging quantum-mechanical accuracy with computational speed so small, passionate teams can simulate complex matter at scales once reserved for national supercomputers.",
      },
      {
        title: "Open scientific research tools",
        body: "Building clean, dependable software tools for researchers — from dataset auditing and molecular/crystal screening pipelines to experiment-monitoring utilities like calibration drift forecasting.",
      },
      {
        title: "Truth inside messy scientific data",
        body: "Public scientific repositories hold treasures buried beneath uneven labels and artefacts. We build transparent cleaning and validation layers so every discovery stands on solid ground.",
      },
    ],
    caveat:
      "Our materials work is computational first. We never claim experimental synthesis until a partner laboratory tests a prediction in physical matter — and when that happens, we will credit and celebrate those laboratory partners openly.",
    dataHeading: "Open science archives we build from",
    dataNote:
      "Public scientific archives and open-source foundations. Eternal Labs is independent and unaffiliated with these organisations.",
    dataSources: [
      { name: "Materials Project", url: "https://materialsproject.org" },
      { name: "Open Quantum Materials Database", url: "https://oqmd.org" },
      { name: "AFLOW", url: "http://aflow.org" },
      { name: "NOMAD", url: "https://nomad-lab.eu" },
      { name: "Inorganic Crystal Structure Database", url: "https://icsd.products.fiz-karlsruhe.de" },
    ],
    invitation:
      "If you study physics, mathematics, quantum science, chemistry, or materials — or build software tools that empower scientists — let us discover and publish together.",
  },
  {
    key: "ai-ml",
    path: "ai-ml",
    name: "AI and Machine Learning",
    shortName: "AI & ML",
    emphasis: "tertiary",
    roleLabel: "Intelligence Core & Independent Research",
    tagline: "Applied across Space and Science — and advancing original AI models of our own.",
    summary:
      "AI is both the engine we implement across every Space and Science project and an independent research frontier of its own — where we design new models, probe how intelligence learns and forgets, and publish open breakthroughs.",
    illustration: "light-curve",
    highlights: ["Space & Science AI", "New Model Research", "Quantization & LoRA", "Rigorous Evaluation"],
    intro: [
      "At Eternal Labs, AI plays two vital roles. First, it is the intelligence layer embedded directly inside our Space and Science frontiers — powering exoplanet transit detection on Kepler data, Martian terrain segmentation, orbital conjunction triage in Astral, satellite change detection in Chronos, and learned potentials for materials discovery.",
      "Second, we conduct independent foundational AI/ML research to create new models, architectures, and evaluation methods from first principles. From studying per-fact quantization damage and LoRA repair to designing domain-grounded neural architectures, our AI team builds original intelligence worthy of scientific truth.",
    ],
    sections: [
      {
        title: "Implemented across Space & Science",
        body: "We engineer domain-grounded AI directly into our Space and Science projects: neural-physics triage for crowded orbits, transit models for Kepler and Hubble light curves, vision models for Martian terrain and Earth observation, and surrogate models for crystal and materials discovery. Every model keeps physics and uncertainty in the driver's seat.",
      },
      {
        title: "Independent AI/ML model research",
        body: "Alongside applied systems, we run original research into machine learning itself — building new model architectures, studying how compressed models retain or lose factual knowledge, and establishing strict evaluation standards. Curious independent researchers can propose hypotheses, train models, and co-author open papers with full credit.",
      },
    ],
    dataHeading: "Open archives & tooling we build from",
    dataNote:
      "Public scientific archives and open-source foundations. Eternal Labs is independent and unaffiliated with these organisations.",
    dataSources: [
      { name: "arXiv, machine learning", url: "https://arxiv.org/list/cs.LG/recent" },
      { name: "MAST, Space Telescope Science Institute", url: "https://mast.stsci.edu" },
      {
        name: "NASA Exoplanet Archive",
        url: "https://exoplanetarchive.ipac.caltech.edu",
      },
      { name: "NASA Planetary Data System", url: "https://pds.nasa.gov" },
      { name: "Astropy", url: "https://www.astropy.org" },
      { name: "PyTorch", url: "https://pytorch.org" },
    ],
    invitation:
      "If you want to engineer original AI models — both deployed inside our Space and Science frontiers and pursued through independent ML research — your seat awaits.",
  },
] as const;

export type DomainKey = (typeof domains)[number]["key"];
export type DomainPath = (typeof domains)[number]["path"];
export type DomainIllustration = "orbit" | "light-curve" | "lattice";

/**
 * The shape every domain record has, with optional fields declared. Pages take
 * this type, so a domain without focus sections, caveats or a tagline still
 * type-checks.
 */
export type DomainEntry = {
  readonly key: DomainKey;
  readonly path: string;
  readonly name: string;
  readonly shortName: string;
  readonly emphasis: "primary" | "secondary" | "tertiary";
  readonly roleLabel: string;
  readonly tagline: string;
  readonly summary: string;
  readonly illustration: DomainIllustration;
  readonly highlights: readonly string[];
  readonly intro: readonly string[];
  readonly focus?: readonly { readonly title: string; readonly body: string }[];
  readonly sections?: readonly { readonly title: string; readonly body: string }[];
  readonly caveat?: string;
  readonly dataHeading: string;
  readonly dataNote: string;
  readonly dataSources: readonly { readonly name: string; readonly url: string }[];
  readonly invitation: string;
};

export const domainKeys = domains.map((domain) => domain.key) as readonly DomainKey[];

export function getDomainByKey(key: string): DomainEntry | undefined {
  return domains.find((domain) => domain.key === key) as DomainEntry | undefined;
}

export function getDomainByPath(path: string): DomainEntry | undefined {
  return domains.find((domain) => domain.path === path) as DomainEntry | undefined;
}
