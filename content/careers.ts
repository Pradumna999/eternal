/**
 * Open roles.
 *
 * These are the positions the lab is actually hiring for. Keep them concrete:
 * a role that cannot be described without invented benefits is not open yet.
 * Set `status` to "closed" when a role is filled or paused; closed roles are
 * not rendered in production.
 */
export const careers = [
  {
    slug: "founding-ai-engineer",
    title: "Founding AI engineer",
    area: "AI and Machine Learning",
    location: "Remote",
    commitment: "Full-time",
    summary:
      "Own the models and evaluation harnesses behind the lab's AI for science work, starting with the first public project.",
    responsibilities: [
      "Build and evaluate models on open scientific data, writing the evaluation before the model.",
      "Turn a research question into a small experiment that someone else can repeat.",
      "Publish the method, the code and the cases where it fails.",
    ],
    requirements: [
      "Strong Python and a working grasp of modern machine learning.",
      "Comfort reading a paper and reimplementing the part that matters.",
      "Something you built and can explain, in any field.",
    ],
    status: "open",
  },
  {
    slug: "space-systems-researcher",
    title: "Space systems researcher",
    area: "Space Technology",
    location: "Remote",
    commitment: "Part-time or contract",
    summary:
      "Work on orbit determination and close-approach screening for Astral, the lab's first space project.",
    responsibilities: [
      "Work with public ephemeris and conjunction data without overstating what it can tell us.",
      "Prototype screening methods and measure their false-positive behaviour.",
      "Write up assumptions and limits alongside every result.",
    ],
    requirements: [
      "Working knowledge of orbital mechanics and numerical methods.",
      "Python or another language you can use for real analysis, not just notebooks.",
      "Patience for data that is incomplete, late or wrong.",
    ],
    status: "open",
  },
  {
    slug: "materials-research-collaborator",
    title: "Materials research collaborator",
    area: "Science and Materials Discovery",
    location: "Remote",
    commitment: "Part-time",
    summary:
      "Help build a materials screening pipeline from public crystal data to a shortlist worth testing.",
    responsibilities: [
      "Assemble and clean public materials datasets, documenting every join and exclusion.",
      "Compare candidate screening methods on the same held-out set.",
      "Keep the pipeline reproducible from a clean checkout.",
    ],
    requirements: [
      "Comfort with Python, data cleaning and basic statistics.",
      "Enough materials or chemistry background to question a bad label.",
      "The habit of writing down why a result might be wrong.",
    ],
    status: "open",
  },
] as const;
