import Link from "next/link";

type Pathway = {
  title: string;
  body: string;
  links: { label: string; href: string }[];
};

const pathways: readonly Pathway[] = [
  {
    title: "AI & Machine Learning",
    body: "Study model compression and repair, train and evaluate vision models, and build scientific ML pipelines inside live research.",
    links: [
      { label: "AI/ML Researcher", href: "/careers#aiml-researcher" },
      { label: "AI/ML Engineer", href: "/careers#aiml-engineer" },
      { label: "LoRA Repair study", href: "/projects/lora-repair" },
    ],
  },
  {
    title: "Software Engineering",
    body: "Build the web platform, data pipelines, tooling and interfaces that turn research into reliable software.",
    links: [
      { label: "Software Engineer", href: "/careers#software-engineer" },
      { label: "Full Stack Developer", href: "/careers#full-stack-developer" },
      { label: "Testers & QA", href: "/careers#testers" },
    ],
  },
  {
    title: "Aerospace & Space Technology",
    body: "Work on orbital mechanics, satellite conjunction screening and Earth observation with clear physical assumptions.",
    links: [
      { label: "Aerospace Engineer", href: "/careers#aerospace-engineer" },
      { label: "Astral", href: "/projects/astral" },
      { label: "Chronos", href: "/projects/chronos" },
    ],
  },
  {
    title: "Materials Discovery",
    body: "Explore computational materials science, interatomic potentials and reproducibility for disordered materials.",
    links: [
      { label: "Materials Researcher", href: "/careers#materials-researcher" },
      { label: "Proposed MLIPs direction", href: "/projects/amorphous-glassy-mlips" },
    ],
  },
  {
    title: "Scientific Research",
    body: "Bring questions from physics, mathematics, quantum science or the literature and test them with rigour.",
    links: [
      { label: "Physics, Maths & Quantum roles", href: "/careers#science-students-graduates-physics-math-quantum" },
      { label: "Research Analyst", href: "/careers#research-analyst" },
      { label: "Research record", href: "/research" },
    ],
  },
  {
    title: "Data Science",
    body: "Clean and audit datasets, design evaluations and turn measurements into honest, usable evidence.",
    links: [
      { label: "AI/ML Engineer", href: "/careers#aiml-engineer" },
      { label: "Research Analyst", href: "/careers#research-analyst" },
      { label: "Open problems", href: "/projects" },
    ],
  },
  {
    title: "Design, Communication & Community",
    body: "Shape visual design, clear writing, events and community spaces so serious science reaches people well.",
    links: [
      { label: "Social Media Head & Team", href: "/careers#social-media-head-and-team" },
      { label: "Community Builders", href: "/careers#community-builders" },
      { label: "Event Host", href: "/careers#event-host" },
      { label: "Arts & Humanities pathway", href: "/careers#arts-humanities-students-pathway" },
    ],
  },
  {
    title: "Other Interdisciplinary Contributions",
    body: "Commerce, operations, ethics, documentation and unexpected combinations of skills all have a place here.",
    links: [
      { label: "School & college pathways", href: "/careers#track-students" },
      { label: "All open roles", href: "/careers" },
      { label: "Introduce yourself", href: "/contact" },
    ],
  },
];

export function FindYourPlace() {
  return (
    <section
      id="find-your-place"
      className="section border-t border-twilight/70 bg-deep/45"
      aria-labelledby="place-title"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="data text-foil/95 uppercase">Contributor Pathways</p>
            <h2 id="place-title" className="h-section mt-3 max-w-[16ch]">
              Find your place in the research.
            </h2>
          </div>
          <p className="max-w-[52ch] text-[0.9375rem] leading-[1.7] text-dust lg:col-span-5">
            You do not need a prestigious university, years of experience or an advanced degree.
            School students, college students, independent innovators, researchers, young developers
            and experienced guides all apply through the same form. The Core Team assigns roles
            after assessing skills, interests and project needs.
          </p>
        </div>

        <div className="place-grid mt-10">
          {pathways.map((pathway, index) => (
            <article key={pathway.title} className="place-item">
              <p className="data text-foil/90">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="h-sub mt-2 text-starlight">{pathway.title}</h3>
              <p className="mt-2.5 max-w-[46ch] text-[0.9375rem] leading-[1.7] text-dust">
                {pathway.body}
              </p>
              <ul className="mt-4 flex flex-col gap-1.5 text-[0.875rem]">
                {pathway.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/contact" className="btn btn--primary">
            Apply Now
          </Link>
          <Link href="/careers" className="btn btn--quiet">
            Review all open roles
          </Link>
          <p className="meta max-w-[40ch]">
            All current positions are unpaid and voluntary. Read the contributions note below
            before applying.
          </p>
        </div>
      </div>
    </section>
  );
}
