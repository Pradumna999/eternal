/**
 * Domains are data. The order of this array is the order on the site and the
 * order of importance: Space Technology is the main focus.
 *
 * To add a fourth domain: add an entry here (key, path, name, copy, data
 * sources, illustration), then reference the key from content/projects.ts.
 * Navigation, the home page bands, the footer and the domain route all read
 * from this array. If the new domain needs a new illustration, add one
 * component to components/domains/illustrations.tsx and name it below.
 */
export const domains = [
  {
    key: "space",
    path: "space-tech",
    name: "Space Technology",
    shortName: "Space",
    emphasis: "primary",
    tagline: "Understanding space, and building for it.",
    summary:
      "Orbits are crowded and getting busier. We work on the software that keeps track of what is up there: screening close approaches, reading mission data, and turning public agency archives into tools researchers can use.",
    illustration: "orbit",
    intro: [
      "Earth orbit is infrastructure now. Navigation, weather, communications, Earth observation and science all depend on objects whose numbers keep climbing, and whose positions are known with less precision than the stakes suggest. Keeping track of them is a software problem as much as an observational one.",
      "We work at that layer: reading public tracking data and mission archives, screening for close approaches, and building the analysis tools that make the data usable for people who are not specialists in orbital mechanics.",
    ],
    focus: [
      {
        title: "Close approaches between objects",
        body: "Tracking data describes where an object was, with uncertainty that grows with time. Deciding which pairs are worth a closer look, early enough to act on, is a filtering problem at scale.",
      },
      {
        title: "Mission and instrument data",
        body: "Agency archives hold decades of observations in formats built for the institution that produced them. We build the extraction and analysis layers that make them usable outside it.",
      },
      {
        title: "Software for space systems",
        body: "Tools that support spacecraft operations and mission planning, held to the standard of any critical system: tested, documented, and explicit about what they do not handle.",
      },
    ],
    dataHeading: "Data and tools we work from",
    dataNote:
      "Public archives and open-source tools. Eternal Labs is not affiliated with these organisations, and listing them implies no endorsement.",
    dataSources: [
      { name: "NASA Open Data Portal", url: "https://data.nasa.gov" },
      { name: "NASA Earthdata", url: "https://www.earthdata.nasa.gov" },
      { name: "JPL Horizons", url: "https://ssd.jpl.nasa.gov/horizons/" },
      { name: "ESA Space Safety", url: "https://www.esa.int/Space_Safety" },
      { name: "CelesTrak", url: "https://celestrak.org" },
      { name: "MAST, Space Telescope Science Institute", url: "https://mast.stsci.edu" },
      { name: "NASA Astrophysics Data System", url: "https://ui.adsabs.harvard.edu" },
      { name: "Canadian Space Agency", url: "https://www.asc-csa.gc.ca/eng/" },
    ],
    invitation:
      "If you work with orbital data, instruments or flight software, there is a way in. Tell us what you know and what you would want to build.",
  },
  {
    key: "ai-ml",
    path: "ai-ml",
    name: "AI and Machine Learning",
    shortName: "AI and ML",
    emphasis: "secondary",
    tagline: "Intelligence for science, and research into intelligence itself.",
    summary:
      "Machine learning is becoming part of the scientific method. We apply it where faint signals hide in noise, and we study the models themselves: what they learn, where they fail, and how to measure both.",
    illustration: "light-curve",
    intro: [
      "Scientific instruments produce more data than anyone can inspect, and the interesting part is usually small: a dip in a light curve, a shift in a spectrum, a handful of frames that do not fit. Machine learning is good at finding those, once someone has decided what fitting means.",
      "The other half of the work is the model itself. A method that cannot be checked should not be used to make a scientific claim, so we spend time on evaluation, uncertainty and failure modes before we spend it on results.",
    ],
    sections: [
      {
        title: "AI for science",
        body: "Observation data is noisy, unevenly sampled and often unlabelled. We work on detection and classification methods that keep the noise model explicit, so a detection can be traced back to the data that produced it rather than trusted as a score. The transit problem is a good example: a planet crossing its star dims it by a fraction of a percent, and the dip has to be separated from stellar variability, instrument drift and the way the observation was scheduled.",
      },
      {
        title: "Core AI research",
        body: "We do independent work on machine-learning methods: how models behave outside the distribution they were trained on, how their confidence can be measured rather than asserted, and what evaluation looks like when the ground truth is expensive. This is slow, unglamorous work, and it is the part that decides whether any of the rest can be believed.",
      },
    ],
    dataHeading: "Data and tools we work from",
    dataNote:
      "Public archives and open-source tools. Eternal Labs is not affiliated with these organisations, and listing them implies no endorsement.",
    dataSources: [
      { name: "MAST, Space Telescope Science Institute", url: "https://mast.stsci.edu" },
      {
        name: "NASA Exoplanet Archive",
        url: "https://exoplanetarchive.ipac.caltech.edu",
      },
      { name: "NASA Astrophysics Data System", url: "https://ui.adsabs.harvard.edu" },
      { name: "arXiv, machine learning", url: "https://arxiv.org/list/cs.LG/recent" },
      { name: "Astropy", url: "https://www.astropy.org" },
      { name: "PyTorch", url: "https://pytorch.org" },
    ],
    invitation:
      "If you want to work on methods that hold up under scrutiny, or you have a dataset that deserves a better question, write to us.",
  },
  {
    key: "materials",
    path: "materials",
    name: "Science and Materials Discovery",
    shortName: "Materials",
    emphasis: "tertiary",
    tagline: "Finding what the data is hiding.",
    summary:
      "Useful materials are usually found long after the physics says they should exist. We search computationally: predicting crystal structures, learning interatomic potentials, and looking for structure in datasets nobody has fully read.",
    illustration: "lattice",
    intro: [
      "Materials discovery has traditionally run on intuition, patience and luck. Computation changes the order of operations: predict, rank, then test. The expensive part stops being the search and becomes deciding which few candidates deserve a laboratory.",
      "Our work here is computational. We predict structures, approximate quantum-mechanical behaviour closely enough to search a larger space, and look for patterns in public materials data that survive a change of method.",
    ],
    focus: [
      {
        title: "Crystal structure prediction",
        body: "Given a composition and a pressure, what will the atoms do? Prediction methods generate candidate structures and rank them by stability, then by whether they could plausibly be made.",
      },
      {
        title: "Learned interatomic potentials",
        body: "Quantum simulation is accurate and slow. Learned potentials approach that accuracy at a fraction of the cost, as long as you know where the approximation stops holding.",
      },
      {
        title: "Structure in scientific datasets",
        body: "Materials datasets are large, uneven and partly wrong. Finding the pattern that is real, rather than an artefact of how the data was collected, is the research problem.",
      },
    ],
    caveat:
      "Our materials work is computational. Nothing we publish has been synthesised or experimentally validated by us. Experimental validation will come through laboratory partnerships, and we will state clearly when it has happened, with whom, and what was measured.",
    dataHeading: "Data and tools we work from",
    dataNote:
      "Public archives and open-source tools. Eternal Labs is not affiliated with these organisations, and listing them implies no endorsement.",
    dataSources: [
      { name: "Materials Project", url: "https://materialsproject.org" },
      { name: "Open Quantum Materials Database", url: "https://oqmd.org" },
      { name: "AFLOW", url: "http://aflow.org" },
      { name: "NOMAD", url: "https://nomad-lab.eu" },
      { name: "Inorganic Crystal Structure Database", url: "https://icsd.products.fiz-karlsruhe.de" },
    ],
    invitation:
      "If you run a laboratory that can test a prediction, or you work on structure prediction and want a second pair of eyes, we would like to hear from you.",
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
  readonly tagline: string;
  readonly summary: string;
  readonly illustration: DomainIllustration;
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
