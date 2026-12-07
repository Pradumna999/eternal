/**
 * Site-level copy and configuration.
 *
 * Anything here is a deliberate editorial decision. Keep it plain and true;
 * the lab is at the beginning and the site says so.
 */
export const site = {
  name: "Eternal Labs",
  /** Used as the default page title suffix and in structured data. */
  tagline: "AI and science for a future beyond Earth",
  description:
    "Eternal Labs builds AI and science to help humanity live beyond Earth, and brings young minds from everywhere to build it with us.",
  /** The status line the brief requires on the home page and in the footer. */
  statusLine:
    "Eternal Labs is in its earliest stage. The founding team is forming and we are open to collaborators.",
  missionLine: "Eternal Labs builds AI and science to help humanity live beyond Earth.",
  visionHeading: "Humanity beyond Earth.",
  visionBody:
    "The long future of our species lies in the vast expanse of the universe. We want to help people reach it, by making real progress in science and space technology, and by helping more people see why it matters.",
  heroSubline:
    "Eternal Labs builds AI and science to help humanity live beyond Earth, and brings young minds from everywhere to build it with us.",
  missionHeading: "What we are here to do.",
  commitments: [
    {
      title: "Build",
      body: "We use AI to turn data from space missions and scientific archives into discoveries and working tools. The work is public wherever it can be: code, methods, and the reasoning that led there.",
    },
    {
      title: "Research",
      body: "We do independent research on core AI and machine-learning models, the methods science will increasingly depend on. Questions come first, and a paper follows when the evidence holds.",
    },
    {
      title: "Gather",
      body: "We run a global, collaborative environment where young people work on real problems together: open projects, working groups, and online science events. Curiosity is the only entry requirement.",
    },
    {
      title: "Inspire",
      body: "We raise public awareness of space and science, and of why pursuing humanity's future beyond Earth is worth the effort. The case is made by showing the work, not by asserting it.",
    },
  ],
  communityWays: [
    {
      title: "Open problems",
      body: "Problems posted by projects, written so that someone outside the lab can start on one. Take one, work in the open, and be credited for it.",
    },
    {
      title: "Working groups",
      body: "One per domain. Small, asynchronous, and led by whoever is doing the work that month rather than by seniority.",
    },
    {
      title: "Online sessions",
      body: "Regular calls where work in progress is shown and argued with. Attending one is the fastest way to find out whether this is for you.",
    },
    {
      title: "Science events",
      body: "Larger open sessions with a topic, a speaker and time for questions, announced here and in the community space.",
    },
  ],
  joinHeading: "Work on something hard, in the open.",
  joinBody:
    "If you are young, curious and willing to be wrong in public, there is a place for you here. Tell us what you know, or what you want to learn, and we will find something real to work on together.",
  principles: [
    {
      title: "Open by default",
      body: "Code, data and reasoning are public unless there is a specific reason they cannot be. Work that cannot be inspected cannot be trusted.",
    },
    {
      title: "Honest about uncertainty",
      body: "Every claim carries what it rests on. A result with a caveat is worth more than a confident sentence with nothing behind it.",
    },
    {
      title: "Credit everyone",
      body: "Contributors are named, reviewers are named, and the people whose data we build on are cited. Early work deserves visible authorship.",
    },
    {
      title: "Validate before claiming",
      body: "Nothing is described as working until it has been tested in a way someone else could repeat. Until then it is an idea, and it says so.",
    },
  ],
} as const;
