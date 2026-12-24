import {
  contributionsNoteClosing,
  contributionsNoteHeading,
  contributionsNoteParagraphs,
} from "@/content/governance";

/**
 * The voluntary contribution disclosure. It is deliberately readable body
 * text, not tiny footer print, and appears near every application action.
 */
export function ContributionsNote({
  id = "contributions-note",
  headingLevel = "h2",
}: {
  id?: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <section
      id={id}
      className="contributions-note"
      aria-labelledby={`${id}-title`}
    >
      <div className="container-page">
        <div className="contributions-note__panel">
          <p className="data text-foil/95 uppercase">Voluntary participation</p>
          <Heading id={`${id}-title`} className="h-section mt-3 max-w-[22ch]">
            {contributionsNoteHeading}
          </Heading>
          <div className="mt-6 grid gap-x-12 gap-y-4 lg:grid-cols-2">
            {contributionsNoteParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-[58ch] text-[1rem] leading-[1.72] text-starlight/85"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-6 max-w-[62ch] border-l border-foil/60 pl-5 text-[1.0625rem] leading-[1.65] text-starlight">
            {contributionsNoteClosing}
          </p>
        </div>
      </div>
    </section>
  );
}
