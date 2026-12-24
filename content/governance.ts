/**
 * How Eternal Labs operates.
 *
 * These records describe the organisational model: Core Team direction,
 * contributor role assignment, the project development process, the
 * contributor journey and the open-source commitment. Nothing here claims a
 * repository, licence or release that does not exist yet.
 */

export const coreTeamResponsibilities = [
  "Identifying and evaluating potential research and engineering projects.",
  "Defining project objectives, scope and priorities.",
  "Establishing technical and research direction.",
  "Breaking projects into manageable tasks and milestones.",
  "Determining the skills and expertise required.",
  "Coordinating project development and evaluating progress.",
] as const;

export const assignmentFactors = [
  "Skills and technical expertise.",
  "Research interests.",
  "Experience and learning goals.",
  "The requirements of the respective project.",
  "Project capacity and current priorities.",
] as const;

export const workingStructure = [
  "Clear responsibilities and ownership.",
  "Collaboration between different disciplines.",
  "Guidance and technical direction from the Core Team.",
  "Regular progress reviews.",
  "Knowledge sharing and mentorship.",
  "Meaningful individual contributions to collective outcomes.",
] as const;

export const buildSteps = [
  {
    number: "01",
    title: "Research & Project Selection",
    owner: "Core Team",
    summary:
      "The Core Team identifies research opportunities, evaluates feasibility and establishes project priorities.",
    detail:
      "The Core Team studies the frontier, checks whether a problem can be advanced with available data and people, and decides whether it becomes an approved Eternal Labs project. Contributors do not launch official projects on their own; they can bring ideas to the Core Team for review.",
    outputs: ["Project brief and scope", "Priority against current work", "First milestone plan"],
  },
  {
    number: "02",
    title: "Team Formation",
    owner: "Core Team",
    summary:
      "Suitable contributors are selected and assigned responsibilities based on their skills, interests and project requirements.",
    detail:
      "The Core Team defines the skills each project needs, reviews applications against those needs and current capacity, and assigns each accepted contributor a position, responsibilities and a project. An application does not guarantee selection or a particular role.",
    outputs: ["Role assignment", "Named project and lead", "Clear responsibilities"],
  },
  {
    number: "03",
    title: "Collaborative Development",
    owner: "Core Team + contributors",
    summary:
      "Contributors work with the Core Team and their respective project members to execute research and engineering tasks.",
    detail:
      "Work is split into manageable tasks and milestones. Contributors work directly with the Core Team and assigned teammates across disciplines, with regular progress reviews, shared documentation and technical guidance from the Core Team.",
    outputs: ["Code, experiments and analyses", "Written progress records", "Shared documentation"],
  },
  {
    number: "04",
    title: "Review & Refinement",
    owner: "Core Team + project team",
    summary:
      "Work undergoes technical review, testing, experimentation and iterative improvement.",
    detail:
      "Results are checked against baselines and tests. Limitations, failed approaches and open questions are written down with the findings. Work is refined until it is reliable enough to describe in public.",
    outputs: ["Reviewed results", "Tests and failure notes", "Recorded limitations"],
  },
  {
    number: "05",
    title: "Public Release",
    owner: "Core Team",
    summary:
      "Completed products, tools and eligible research outputs are prepared for public access and open-source release.",
    detail:
      "Eligible work is prepared with a licence, documentation, release notes and full attribution. Where material cannot legally or safely be redistributed, the eligible source code is published with documentation and alternative access instructions.",
    outputs: ["Public repository and licence", "Documentation and release notes", "Credited authors and contributors"],
  },
] as const;

export const journeySteps = [
  {
    number: "01",
    title: "Discover Eternal Labs",
    body: "Read the mission, the operating model and the principles. See what the lab is building and what it refuses to claim.",
  },
  {
    number: "02",
    title: "Explore Research",
    body: "Read Astral, Chronos and the LoRA Repair study, including their methods, limitations and open problems.",
  },
  {
    number: "03",
    title: "Apply",
    body: "Send an introduction through the contact page and name the roles or frontiers that fit your skills and interests.",
  },
  {
    number: "04",
    title: "Get Assessed",
    body: "The Core Team reviews each application against skills, interests, experience, learning goals and current project needs. Applying does not guarantee selection or a role.",
  },
  {
    number: "05",
    title: "Receive a Project & Role Assignment",
    body: "Accepted contributors receive a named project, a role, clear responsibilities and the Core Team contact who coordinates their work.",
  },
  {
    number: "06",
    title: "Collaborate with the Core Team",
    body: "Work directly with the Core Team and assigned teammates, with clear tasks, regular progress reviews and shared documentation.",
  },
  {
    number: "07",
    title: "Build & Validate",
    body: "Do the research or engineering, test it, record limits and take part in technical review and refinement.",
  },
  {
    number: "08",
    title: "Public Open-Source Release",
    body: "Eligible products, tools and research outputs are prepared for public access and open-source release, with licence, documentation and visible credit.",
  },
] as const;

export const openSourceDeliverables = [
  "Software applications and engineering tools.",
  "Source code and repositories.",
  "Technical documentation.",
  "Reproducible research workflows.",
  "Implementation guides.",
  "Supporting scripts and utilities.",
  "Research findings and technical reports.",
  "Eligible datasets and project resources.",
] as const;

export const openSourcePrinciples = [
  "Public accessibility should be the default for completed products.",
  "Source code should be released under an appropriately selected open-source licence.",
  "Documentation should make projects understandable and usable by external contributors.",
  "Development should favour reproducibility and transparent technical practices.",
  "Existing open-source projects and their licences must be respected.",
  "Sensitive information, credentials, restricted datasets and legally protected material must never be exposed in public repositories.",
  "Third-party assets and datasets must be checked for redistribution permissions before public release.",
] as const;

/**
 * Release status as it actually stands. Update this list only when a
 * repository, licence or release is genuinely public.
 */
export const releaseStatus = [
  {
    name: "Eternal Labs website",
    status: "Public",
    detail: "Source code is public on GitHub under the Apache License 2.0.",
    href: "https://github.com/Pradumna999/eternal",
    linkLabel: "View repository",
  },
  {
    name: "Astral",
    status: "Not released yet",
    detail:
      "In development. No public repository, open-source licence or release exists yet. Links will be added here when they do.",
  },
  {
    name: "Chronos",
    status: "Not released yet",
    detail:
      "In development. No public repository, open-source licence or release exists yet. Links will be added here when they do.",
  },
  {
    name: "Does LoRA repair what quantization breaks?",
    status: "Not released yet",
    detail:
      "The study is written up but not posted to arXiv or IEEE. No code or data release is published yet. Links will be added when they exist.",
  },
] as const;

export const unpaidDisclosure =
  "All Eternal Labs roles are currently unpaid and voluntary. The lab does not offer a salary, stipend or benefits at this stage. If a paid arrangement is ever introduced, it will be agreed in writing before any work begins.";

export const contributionsNoteHeading = "An Important Note About Contributions";

export const contributionsNoteParagraphs = [
  "At this stage, all positions and opportunities at Eternal Labs are unpaid and voluntary.",
  "There is currently no salary, stipend or guaranteed financial compensation. Contributors participate voluntarily because they are interested in research, innovation, learning and building meaningful technology together.",
  "We are committed to transparent recognition and attribution. Contributions will be credited appropriately according to the actual work contributed, including relevant project acknowledgements and research authorship where justified.",
  "Our long-term intention is to establish Eternal Labs as an official company and, once the organisation secures investment, introduce performance-based compensation for contributors.",
  "This is a future objective, not a current payment commitment or guarantee. Any future compensation will depend on funding, responsibilities and formal agreements.",
] as const;

export const contributionsNoteClosing =
  "Please apply only if you are comfortable contributing voluntarily under the current arrangement.";

export const organisationalModel =
  "The Core Team defines the research direction. Contributors are selected and assigned meaningful roles. Teams work together to research, engineer, test and develop substantial projects. Completed products are released as open-source resources for the wider public.";

export const proposedInitiatives = [
  {
    slug: "amorphous-glassy-mlips",
    title: "Amorphous & Glassy Material MLIPs",
    status: "Proposed · not yet active",
    summary:
      "A proposed research initiative on machine-learned interatomic potentials (MLIPs) for amorphous and glassy materials — disordered solids where structure, relaxation and thermal history make simulation and validation hard.",
    points: [
      "Question: can current MLIPs reproduce the structure, mechanical response and thermal behaviour of glass-forming systems closely enough to guide real materials work?",
      "Why it is hard: glasses have no long-range order, relax slowly and depend on thermal history, so a model that fits crystals can still miss the disordered state.",
      "Approach if approved: compare open MLIP models on public amorphous and glassy datasets against density-functional and experimental references, and report where they fail.",
      "Status: proposed only. The Core Team has not opened this project. No data, code, results or partner laboratory exist yet; scope and milestones would be published if it is approved.",
    ],
  },
] as const;
