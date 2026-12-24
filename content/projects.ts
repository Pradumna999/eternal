/**
 * Projects.
 *
 * Only `public` entries reach a production build. Every record keeps its
 * limitations on the page after results arrive, and no entry claims more than
 * has been measured.
 */
export const projects = [
  {
    slug: "astral",
    title: "Astral",
    summary:
      "A hybrid neural-physics system that ranks satellite close approaches so analysts look at the dangerous ones first.",
    domain: "space",
    status: "in-development",
    visibility: "public",
    featured: true,
    startedAt: "2026-10-01",
    tags: ["conjunction screening", "orbit propagation", "neural triage"],
    stack: ["SGP4", "PyTorch", "ONNX"],
    visual: "conjunction",
    team: [{ memberSlug: "pradumna", role: "Lead" }],
    dataSources: [
      { name: "CelesTrak", url: "https://celestrak.org" },
      { name: "Space-Track", url: "https://www.space-track.org" },
    ],
    openProblems: [
      {
        title: "Does the triage score transfer across orbit regimes?",
        description:
          "The model is trained on generated encounters. Measure whether the same threshold holds for low Earth orbit, polar orbits and the geostationary belt, and report where it does not.",
      },
      {
        title: "What can be said without covariance?",
        description:
          "Most public element sets carry no covariance, so a probability of collision cannot be computed. Define the strongest honest statement available from a miss distance alone.",
      },
      {
        title: "Screening on a single-board computer",
        description:
          "Run a full catalogue through ingestion, propagation, pruning and inference on low-cost hardware, and publish the latency, memory ceiling and deferred-queue behaviour.",
      },
    ],
    updates: [
      {
        date: "2026-12-14",
        title: "Project record opened",
        body: "The hybrid method and the held-out evaluation are now described here, with the questions that remain open.",
      },
    ],
    bodyPath: "projects/astral.mdx",
  },
  {
    slug: "lora-repair",
    title: "Does LoRA repair what quantization breaks?",
    summary:
      "A per-fact study of which facts quantization breaks, and whether a short LoRA step brings them back.",
    domain: "ai-ml",
    subdomain: "core-ai",
    status: "active",
    visibility: "public",
    featured: true,
    startedAt: "2026-11-01",
    tags: ["quantization", "LoRA", "evaluation"],
    stack: ["PyTorch", "Transformers", "PEFT", "bitsandbytes", "PopQA"],
    visual: "quantization",
    team: [{ memberSlug: "pradumna", role: "Lead" }],
    dataSources: [
      { name: "PopQA", url: "https://huggingface.co/datasets/akariasai/PopQA" },
      { name: "WikiText-2", url: "https://huggingface.co/datasets/Salesforce/wikitext" },
    ],
    openProblems: [
      {
        title: "A within-relation answer shuffle",
        description:
          "The shuffled-answer control permutes answers across relations. A within-relation shuffle would separate learned answer frequencies from factual knowledge.",
      },
      {
        title: "Repeat the repair arms across seeds",
        description:
          "All repair results come from one model and one seed. Intervals currently reflect sampling of facts, not training variance.",
      },
      {
        title: "Stricter answer matching",
        description:
          "Exact match accepts any normalised alias at a word boundary. Recompute recovery under stricter matching and report how much of the effect survives.",
      },
    ],
    updates: [
      {
        date: "2026-12-14",
        title: "Manuscript in preparation",
        body: "The study is written up but not yet posted to arXiv or IEEE. Links will be added when they exist.",
      },
    ],
    bodyPath: "projects/lora-repair.mdx",
  },
  {
    slug: "chronos",
    title: "Chronos",
    summary:
      "Detecting real change between two satellite images of the same place, and rejecting clouds, seasons and shadows.",
    domain: "space",
    status: "in-development",
    visibility: "public",
    featured: true,
    startedAt: "2026-12-01",
    tags: ["change detection", "Earth observation", "computer vision"],
    stack: ["LEVIR-CD", "Sentinel-2", "TinyCD", "PyTorch"],
    visual: "change",
    team: [{ memberSlug: "pradumna", role: "Lead" }],
    dataSources: [
      { name: "LEVIR-CD", url: "https://justchenhao.github.io/LEVIR/" },
      { name: "Copernicus Data Space", url: "https://dataspace.copernicus.eu" },
    ],
    openProblems: [
      {
        title: "Separating construction from season",
        description:
          "A field that changes colour is not a new building. Build a test set where seasonal and illumination change are present, and measure how often the model is fooled.",
      },
      {
        title: "Cross-sensor generalisation",
        description:
          "Train on one sensor and test on another with different resolution and band response. Report the drop instead of tuning it away.",
      },
      {
        title: "How clean are the labels?",
        description:
          "Public change-detection datasets contain missed and misplaced annotations. Audit a sample and state the label noise before reporting a score.",
      },
    ],
    updates: [
      {
        date: "2026-12-14",
        title: "Project record opened",
        body: "The pipeline and the evaluation plan are public. Results will follow the current round of model testing.",
      },
    ],
    bodyPath: "projects/chronos.mdx",
  },
  {
    slug: "amorphous-glassy-mlips",
    title: "Amorphous & Glassy Material MLIPs",
    summary:
      "A proposed research direction on machine-learned interatomic potentials for disordered amorphous and glassy materials.",
    domain: "materials",
    status: "proposed",
    visibility: "public",
    featured: true,
    startedAt: "2026-12-24",
    tags: ["machine-learned interatomic potentials", "amorphous materials", "atomistic simulation"],
    visual: "amorphous",
    team: [],
    openProblems: [
      {
        title: "Do crystal-trained potentials transfer to glasses?",
        description:
          "A model that fits ordered crystals can still miss the disordered state. Measure where transfer fails before choosing an architecture.",
      },
      {
        title: "How much does thermal history matter?",
        description:
          "Glassy structures depend on how they were cooled. Decide which preparation histories a dataset must represent and report what it leaves out.",
      },
      {
        title: "Which reference data can be used openly?",
        description:
          "Survey open amorphous and glassy datasets, check licensing and coverage, and state clearly where reference calculations must be generated.",
      },
    ],
    updates: [
      {
        date: "2026-12-24",
        title: "Proposal recorded",
        body: "This research direction is published for discussion and collaboration. It is not active, and no data, code, model or results exist yet.",
      },
    ],
    bodyPath: "projects/amorphous-glassy-mlips.mdx",
  },
  {
    slug: "q-scout",
    title: "Q-Scout",
    summary: "Forecasting calibration drift in quantum hardware before experiments degrade.",
    domain: "ai-ml",
    subdomain: "ai-for-science",
    status: "in-development",
    visibility: "draft",
    startedAt: "2026-11-01",
    tags: ["calibration", "time series"],
    team: [{ memberSlug: "pradumna", role: "Lead" }],
    bodyPath: "projects/q-scout.mdx",
  },
] as const;
