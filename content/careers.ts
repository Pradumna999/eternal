/**
 * Open roles at Eternal Labs.
 *
 * Eternal Labs welcomes school students, fresher college students, graduates,
 * working professionals, and independent innovators alike. Core projects are
 * initiated by the Core Team, and contributors are assigned clear, respected
 * roles matched to their titles — with every contribution visibly credited.
 */
export const careers = [
  /* ------------------------------------------------------------------ *
   * 01 · Executive & Project Leadership
   * ------------------------------------------------------------------ */
  {
    slug: "cto",
    title: "Chief Technology Officer (CTO)",
    area: "Executive & Technical Leadership",
    track: "leadership",
    location: "Remote · Global",
    commitment: "Core Leadership",
    openings: 1,
    backgrounds: [
      "Systems Architects",
      "Ex-Space / R&D Leads",
      "Ex-Founders",
      "PhD / Senior Builders",
    ],
    summary:
      "Partner directly with the founder to set technical architecture across Space, Science, and AI — guiding Core Team projects from early hypothesis to reliable deployment.",
    responsibilities: [
      "Define engineering standards, system architecture, and technical roadmaps across all Eternal Labs initiatives.",
      "Review models, flight/orbital software, and scientific tools alongside Project Heads before public release.",
      "Mentor young engineers and student researchers into disciplined, confident builders who ship with integrity.",
      "Ensure every technical claim published under Eternal Labs rests on reproducible evidence.",
    ],
    requirements: [
      "Proven history building and shipping complex software, AI, or aerospace/scientific systems from concept to production.",
      "Deep technical command in at least one core frontier and the curiosity to bridge Space, Science, and AI.",
      "Natural mentorship instinct — patient with emerging young talent and decisive when guiding architecture.",
      "Unwavering commitment to intellectual honesty and purposeful technology for humanity.",
    ],
    status: "open",
  },
  {
    slug: "project-heads",
    title: "Project Heads",
    area: "Project Direction & Delivery",
    track: "leadership",
    location: "Remote · Global",
    commitment: "Full-time, Part-time, or Fellow",
    openings: 4,
    backgrounds: [
      "Engineering Leads",
      "Ex-Student Founders",
      "Senior Researchers",
      "Technical Managers",
    ],
    summary:
      "Take charge of a dedicated Core Team project — coordinating engineers, researchers, analysts, and testers so ambitious ideas cross the finish line into working products.",
    responsibilities: [
      "Own end-to-end execution of a Core Team project, breaking big scientific or engineering goals into clear milestones.",
      "Assign tasks aligned with each contributor's title and ensure every team member's work is properly credited.",
      "Run crisp asynchronous check-ins, unblock teammates across time zones, and protect quality before deployment.",
      "Report progress, bottlenecks, and open questions directly to the Founder and CTO.",
    ],
    requirements: [
      "Demonstrated ability to lead technical or research teams — through startups, open-source initiatives, or university labs.",
      "Strong written clarity, organizational discipline, and empathy for contributors from diverse backgrounds.",
      "Ability to translate between researchers, software engineers, testers, and product analysts.",
    ],
    status: "open",
  },

  /* ------------------------------------------------------------------ *
   * 02 · Science & Frontier Research
   * ------------------------------------------------------------------ */
  {
    slug: "aiml-researcher",
    title: "AI/ML Researcher",
    area: "Core AI Research",
    track: "research",
    location: "Remote · Global",
    commitment: "Full-time, Part-time, or Fellow",
    openings: 4,
    backgrounds: [
      "CS / AI / Math",
      "Master's / PhD",
      "Independent ML Researchers",
      "B.Tech / B.Sc Honors",
    ],
    summary:
      "Conduct original machine learning research within Core Team projects — designing model architectures, studying compression and reliability, and authoring open scientific papers.",
    responsibilities: [
      "Formulate original research hypotheses in deep learning, model calibration, quantization, or scientific ML.",
      "Design controlled experiments with rigorous baselines, ablations, and transparent failure reporting.",
      "Collaborate with AI/ML Engineers to transfer proven breakthroughs into deployed Space and Science systems.",
      "Co-author preprints, technical notes, and peer-reviewed publications with full authorship credit.",
    ],
    requirements: [
      "Strong mathematical foundation in linear algebra, probability, optimization, and modern neural architectures.",
      "Ability to read frontier ML literature critically, spot hidden confounds, and test claims empirically.",
      "Fluency in PyTorch and reproducible experiment tracking.",
    ],
    status: "open",
  },
  {
    slug: "materials-researcher",
    title: "Materials Researcher",
    area: "Science & Materials Discovery",
    track: "research",
    location: "Remote · Global",
    commitment: "Full-time, Part-time, or Fellow",
    openings: 3,
    backgrounds: [
      "Materials Science / Chemistry",
      "Physics / Solid-State",
      "B.Sc / M.Sc / PhD",
      "Computational Chemists",
    ],
    summary:
      "Explore atomic and crystalline frontiers computationally — screening novel materials, modeling interatomic potentials, and building tools that accelerate laboratory discovery.",
    responsibilities: [
      "Curate, clean, and audit open crystal and quantum-materials datasets such as Materials Project, NOMAD, and OQMD.",
      "Develop crystal structure prediction workflows and machine-learned interatomic potential benchmarks.",
      "Partner with experimentalists and AI engineers to shortlist high-value candidates for clean energy and spaceflight.",
    ],
    requirements: [
      "Solid grounding in materials science, condensed-matter physics, thermodynamics, or physical chemistry.",
      "Proficiency in Python and scientific computing libraries for crystal structures and molecular data.",
      "Strict scientific honesty about computational approximations versus experimental synthesis.",
    ],
    status: "open",
  },
  {
    slug: "science-students-graduates-physics-math-quantum",
    title: "Science Students & Graduates (Physics, Mathematics & Quantum Physics)",
    area: "Theoretical & Computational Science",
    track: "research",
    location: "Remote · Global",
    commitment: "Flexible · Research Fellowship",
    openings: 8,
    backgrounds: [
      "Physics (B.Sc / M.Sc / PhD)",
      "Mathematics & Applied Math",
      "Quantum Physics / Quantum Info",
      "Astrophysics",
    ],
    summary:
      "Join dedicated physics, mathematics, and quantum research initiatives — modeling cosmic data, quantum hardware drift, or theoretical foundations with mentorship and publication credit.",
    responsibilities: [
      "Contribute mathematical modeling, physical derivations, and simulation code to Core Team Space and Science projects.",
      "Investigate quantum hardware drift, statistical mechanics, orbital physics, or astrophysical signal extraction.",
      "Write clean derivations, reproducible notebooks, and research notes eligible for open publication.",
    ],
    requirements: [
      "Current student or graduate in Physics, Mathematics, Quantum Physics, Astrophysics, or a closely allied discipline.",
      "Strong analytical problem-solving and comfort translating equations into Python or numerical simulations.",
      "Deep reverence for first-principles thinking and collaborative scientific inquiry.",
    ],
    status: "open",
  },

  /* ------------------------------------------------------------------ *
   * 03 · Engineering & Product Development
   * ------------------------------------------------------------------ */
  {
    slug: "aerospace-engineer",
    title: "Aerospace Engineer",
    area: "Space Technology",
    track: "engineering",
    location: "Remote · Global",
    commitment: "Full-time, Part-time, or Fellow",
    openings: 3,
    backgrounds: [
      "Aerospace / Astronautics",
      "ECE / Mechanical",
      "Ex-Space Company & R&D",
      "CubeSat & Rocketry Alumni",
    ],
    summary:
      "Engineer the physical and orbital backbone of our Space projects — advancing conjunction screening, mission simulation, and planetary/cosmic data pipelines.",
    responsibilities: [
      "Develop orbit propagation, conjunction assessment, and spacecraft telemetry validation workflows in projects like Astral.",
      "Collaborate on processing cosmic and planetary data — including Kepler, Hubble, and Martian terrain datasets.",
      "Document physical assumptions, coordinate frames, and edge-case limits to aerospace safety standards.",
    ],
    requirements: [
      "Strong grounding in orbital mechanics, astrodynamics, propulsion/flight systems, or planetary remote sensing.",
      "Hands-on experience with Python, C++, or numerical flight/simulation software (not solely CAD).",
      "Passion for making spaceflight safer, more transparent, and scientifically ambitious.",
    ],
    status: "open",
  },
  {
    slug: "aiml-engineer",
    title: "AI/ML Engineer",
    area: "Applied AI Systems",
    track: "engineering",
    location: "Remote · Global",
    commitment: "Full-time, Part-time, or Fellow",
    openings: 4,
    backgrounds: [
      "CS / AI / Data Science",
      "B.Tech / M.Tech / MCA",
      "ML Systems Builders",
    ],
    summary:
      "Build, train, optimize, and deploy production machine learning pipelines directly inside Eternal Labs' Space, Astronomy, Earth Observation, and Materials products.",
    responsibilities: [
      "Train and export neural networks for orbital triage (Astral), satellite change detection (Chronos), exoplanet search, and Mars terrain.",
      "Build reliable inference runtimes (ONNX, edge/cloud pipelines) and automated evaluation harnesses.",
      "Work alongside AI/ML Researchers to turn validated research prototypes into fast, maintainable tools.",
    ],
    requirements: [
      "Strong Python and PyTorch skills with practical experience taking models from training to deployment.",
      "Comfort debugging data pipelines, class imbalance, latency ceilings, and silent evaluation bugs.",
      "Care for clean engineering, versioned experiments, and collaborative code review.",
    ],
    status: "open",
  },
  {
    slug: "full-stack-developer",
    title: "Full Stack Developer (Website & Web Platforms)",
    area: "Web Architecture & Experience",
    track: "engineering",
    location: "Remote · Global",
    commitment: "Full-time, Part-time, or Fellow",
    openings: 3,
    backgrounds: [
      "TypeScript / Next.js",
      "React / Tailwind CSS",
      "Cloudflare Workers",
      "WebGL / Interactive UI",
    ],
    summary:
      "Own and elevate the Eternal Labs web platform and product portals — crafting refined, responsive, accessible interfaces backed by dependable APIs and edge infrastructure.",
    responsibilities: [
      "Design, build, and maintain pages, interactive data explorers, forms, and API routes for the Eternal Labs website.",
      "Collaborate with designers, researchers, and product teams to showcase live projects, publications, and community tools.",
      "Optimize Core Web Vitals, accessibility, SEO structure, and Cloudflare edge performance.",
    ],
    requirements: [
      "Strong proficiency in TypeScript, React, Next.js (App Router), modern CSS/Tailwind, and REST/JSON APIs.",
      "An eye for calm, trustworthy typography, layout discipline, and thoughtful interaction.",
      "Experience deploying and debugging production web apps (Cloudflare Workers or similar platforms).",
    ],
    status: "open",
  },
  {
    slug: "software-engineer",
    title: "Software Engineer",
    area: "Core Systems & Scientific Tooling",
    track: "engineering",
    location: "Remote · Global",
    commitment: "Full-time, Part-time, or Fellow",
    openings: 4,
    backgrounds: [
      "CS / IT / ECE / MCA",
      "B.Tech / B.E. / B.Sc",
      "Systems & Backend",
      "Independent Developers",
    ],
    summary:
      "Build the core software engines, data ingestion pipelines, CLI tools, and backend services powering our Space, Materials, and scientific platforms.",
    responsibilities: [
      "Architect scalable data pipelines for large telescope archives, orbital catalogues, and materials repositories.",
      "Write clean, well-tested libraries and APIs in Python, TypeScript, Go, or Rust/C++.",
      "Partner with researchers and engineers to ensure reproducible builds, logging, and reliability.",
    ],
    requirements: [
      "Solid computer science fundamentals in data structures, algorithms, concurrency, and software architecture.",
      "Demonstrated ability to ship clean, maintainable code and write meaningful automated tests.",
      "Enthusiasm for solving hard technical problems alongside domain scientists.",
    ],
    status: "open",
  },
  {
    slug: "testers",
    title: "Testers & Quality Assurance Engineers",
    area: "Verification & Reliability",
    track: "engineering",
    location: "Remote · Global",
    commitment: "Part-time, Full-time, or Fellow",
    openings: 4,
    backgrounds: [
      "QA & Test Automation",
      "CS / IT Students & Grads",
      "Detail-Oriented Builders",
    ],
    summary:
      "Be the guardian of trust before anything ships — breaking assumptions, writing automated checks, and verifying accuracy across websites, APIs, and scientific software.",
    responsibilities: [
      "Test web applications, forms, API endpoints, edge cases, and scientific tools across browsers and devices.",
      "Design test plans, regression checklists, and automated Playwright/unit suites for Core Team releases.",
      "Document reproducible bug reports with crystal-clear steps, logs, and severity.",
    ],
    requirements: [
      "Sharp eye for subtle visual, functional, and data-integrity defects that others overlook.",
      "Familiarity with browser developer tools, Git, and automated testing (or eagerness to master them fast).",
      "Patience, rigour, and pride in protecting the quality of everything carrying Eternal Labs' name.",
    ],
    status: "open",
  },

  /* ------------------------------------------------------------------ *
   * 04 · Research & Product Intelligence
   * ------------------------------------------------------------------ */
  {
    slug: "research-analyst",
    title: "Research Analyst",
    area: "Scientific & Frontier Intelligence",
    track: "analytics",
    location: "Remote · Global",
    commitment: "Part-time, Full-time, or Fellow",
    openings: 3,
    backgrounds: [
      "STEM / Economics / Data",
      "Master's / Bachelor's",
      "Literature & Policy Analysts",
    ],
    summary:
      "Map the scientific landscape before we build — synthesizing papers, open datasets, institutional breakthroughs, and technical gaps across Space, Materials, and AI.",
    responsibilities: [
      "Conduct structured literature reviews across arXiv, NASA/ESA archives, and computational materials benchmarks.",
      "Evaluate dataset quality, licensing, limitations, and competing scientific approaches for Core Team projects.",
      "Produce concise, evidence-backed research briefs that guide what Eternal Labs builds next.",
    ],
    requirements: [
      "Strong analytical writing and the discipline to distinguish verified facts from hype in technical literature.",
      "Ability to navigate scientific papers, data tables, and quantitative metrics comfortably.",
      "Curiosity across space exploration, scientific computing, and AI.",
    ],
    status: "open",
  },
  {
    slug: "product-analyst",
    title: "Product Analyst",
    area: "Product Strategy & Market Fit",
    track: "analytics",
    location: "Remote · Global",
    commitment: "Part-time, Full-time, or Fellow",
    openings: 3,
    backgrounds: [
      "BBA / MBA / MCA / B.Tech",
      "Product & Business Strategy",
      "Market Researchers",
    ],
    summary:
      "Bridge deep technology with real human needs — analyzing markets, comparing alternatives, defining user workflows, and helping lab projects mature into viable products.",
    responsibilities: [
      "Analyze real-world users, market landscapes, and adoption barriers for Astral, Chronos, and upcoming tools.",
      "Define clear product metrics, user journeys, and feature priorities in partnership with Project Heads and engineers.",
      "Gather structured feedback from early adopters and turn insights into actionable product roadmaps.",
    ],
    requirements: [
      "Strong product sense and analytical thinking (comfortable with user interviews, spreadsheets, and competitive teardowns).",
      "Respect for technical depth paired with empathy for end users.",
      "Clear, persuasive written and verbal communication.",
    ],
    status: "open",
  },

  /* ------------------------------------------------------------------ *
   * 05 · Community, Events & Social Media
   * ------------------------------------------------------------------ */
  {
    slug: "community-builders",
    title: "Community Builders",
    area: "Global Community & Culture",
    track: "community",
    location: "Remote · Global",
    commitment: "Part-time or Fellow",
    openings: 4,
    backgrounds: [
      "Student Leaders",
      "Open-Source Maintainers",
      "Club Organizers",
      "Any Discipline",
    ],
    summary:
      "Turn isolated thinkers around the world into a warm, high-trust family — onboarding newcomers, nurturing working circles, and keeping global collaboration alive.",
    responsibilities: [
      "Welcome new students, researchers, and builders into Eternal Labs and help match them with the right circles.",
      "Foster kind, intellectually vibrant discussions across time zones so no young innovator feels alone.",
      "Coordinate campus, online, and international outreach to bring disconnected minds together.",
    ],
    requirements: [
      "Genuine warmth, emotional intelligence, and experience growing student clubs, developer groups, or online communities.",
      "Reliability in asynchronous communication and respect for people across every culture.",
      "Deep belief in Eternal Labs' mission to uplift humanity through youth collaboration.",
    ],
    status: "open",
  },
  {
    slug: "event-host",
    title: "Event Host",
    area: "Colloquia, Workshops & Gatherings",
    track: "community",
    location: "Remote · Global",
    commitment: "Part-time or Fellow",
    openings: 3,
    backgrounds: [
      "Science Communicators",
      "Moderators & Speakers",
      "Student Organizers",
      "Arts / STEM / Commerce",
    ],
    summary:
      "Anchor Eternal Labs' online science colloquia, build demos, and town halls — creating unforgettable spaces where ideas are shared, questioned, and celebrated.",
    responsibilities: [
      "Host and moderate live online sessions, technical project demos, Q&As, and guest talks.",
      "Work with speakers and Project Heads to structure engaging agendas that respect both depth and clarity.",
      "Ensure newcomers feel invited to ask bold questions and participate actively.",
    ],
    requirements: [
      "Poise, clarity, and warmth on camera and voice — able to guide both technical and general audiences.",
      "Preparation habit: you read the speaker's work beforehand so every conversation goes deeper.",
      "Passion for communicating the wonder of space, science, and AI.",
    ],
    status: "open",
  },
  {
    slug: "social-media-head-and-team",
    title: "Social Media Head & Team",
    area: "Storytelling, Brand & Outreach",
    track: "community",
    location: "Remote · Global",
    commitment: "Part-time, Full-time, or Fellow",
    openings: 5,
    backgrounds: [
      "Content Strategists",
      "Science Storytellers",
      "Designers & Video Editors",
      "Arts / Commerce / STEM",
    ],
    summary:
      "Carry the voice of Eternal Labs across the world — transforming real research milestones, project demos, and human stories into inspiring, honest public storytelling.",
    responsibilities: [
      "Lead or support Eternal Labs' presence across X, LinkedIn, YouTube, Instagram, and developer/science channels.",
      "Translate complex breakthroughs in Space, Materials, and AI into clear visuals, threads, short videos, and essays.",
      "Spotlight contributors, student researchers, and open roles so ambitious young minds discover us.",
    ],
    requirements: [
      "Strong command of digital storytelling, visual taste, or video/graphic editing without resorting to hollow hype.",
      "For Social Media Head: experience owning a brand calendar, growing authentic audiences, and mentoring team members.",
      "Respect for scientific accuracy — every post honours what has truly been built.",
    ],
    status: "open",
  },

  /* ------------------------------------------------------------------ *
   * 06 · School & Fresher College Student Pathways (Equal Opportunity)
   * ------------------------------------------------------------------ */
  {
    slug: "commerce-students-pathway",
    title: "Commerce Students — Business Potential & Engineering Support",
    area: "School & Fresher College Pathway",
    track: "students",
    location: "Remote · Global",
    commitment: "Flexible · Equal Opportunity",
    openings: 6,
    backgrounds: [
      "High School Commerce",
      "B.Com / BBA / Economics Freshers",
      "Finance & Business Students",
    ],
    summary:
      "Open to school and fresher college commerce students: evaluate real business potential, map market demand, and directly assist engineering teams with operational clarity.",
    responsibilities: [
      "Study the real-world market potential, cost structures, and adoption pathways of Eternal Labs' projects and tools.",
      "Assist engineering and Core Team leads with documentation, competitor comparisons, partner research, and planning.",
      "Learn how frontier technology ventures turn scientific breakthroughs into sustainable, humane products.",
    ],
    requirements: [
      "Currently in school (Commerce stream) or a fresher in B.Com, BBA, Economics, or related undergraduate study.",
      "Curiosity about how Space, Science, and AI become sustainable enterprises, plus strong willingness to learn.",
      "Integrity, analytical clarity, and respect for collaborative teamwork.",
    ],
    status: "open",
  },
  {
    slug: "science-students-pathway",
    title: "Science Students — Research, Publications & Independent Projects",
    area: "School & Fresher College Pathway",
    track: "students",
    location: "Remote · Global",
    commitment: "Flexible · Equal Opportunity",
    openings: 8,
    backgrounds: [
      "High School Science (PCM / PCB)",
      "B.Sc / Integrated M.Sc Freshers",
      "B.Tech Freshers",
    ],
    summary:
      "Open to school and fresher college science students: conduct real research within Core Team projects, publish findings with visible authorship, and bring new scientific questions to the Core Team for review.",
    responsibilities: [
      "Join guided research work in astronomy, physics, mathematics, materials discovery, or scientific AI alongside mentors.",
      "Write up experiments, literature studies, and results toward open research notes and co-authored publications.",
      "Bring research ideas to the Core Team; approved ideas are scoped into tasks inside an existing project with mentorship and review.",
    ],
    requirements: [
      "Currently in school (Science stream) or a fresher in B.Sc, B.Tech, or foundational science undergraduate programs.",
      "Genuine excitement for asking deep scientific questions and testing them honestly.",
      "Openness to constructive review and sharing credit with fellow young researchers.",
    ],
    status: "open",
  },
  {
    slug: "arts-humanities-students-pathway",
    title: "Arts & Humanities Students — Creative Ideas, Design & Human Meaning",
    area: "School & Fresher College Pathway",
    track: "students",
    location: "Remote · Global",
    commitment: "Flexible · Equal Opportunity",
    openings: 6,
    backgrounds: [
      "High School Arts & Humanities",
      "B.A. / B.Des / Literature / Philosophy",
      "Designers & Storytellers",
    ],
    summary:
      "Open to school and fresher college arts & humanities students: shape Eternal Labs' visual design, creative concepts, ethics, and human storytelling for a global audience.",
    responsibilities: [
      "Contribute fresh creative ideas, visual design, UI/UX concepts, illustration direction, and narrative voice across projects.",
      "Help articulate the human, philosophical, and societal meaning of space exploration, science, and AI.",
      "Collaborate with social media, event, and product teams to make deep science welcoming and inspiring to everyone.",
    ],
    requirements: [
      "Currently in school (Arts/Humanities) or a fresher in B.A., B.Des, Design, Media, Philosophy, or related fields.",
      "Original imagination, taste, or writing/design craft — paired with curiosity about humanity's future.",
      "Willingness to collaborate respectfully with engineers, scientists, and fellow creators worldwide.",
    ],
    status: "open",
  },
] as const;
