import Link from "next/link";
import { journeySteps, unpaidDisclosure } from "@/content/governance";

export function ContributorJourney({
  id = "journey",
  showDisclosure = false,
}: {
  id?: string;
  showDisclosure?: boolean;
}) {
  return (
    <section
      id={id}
      className="section border-t border-twilight/70"
      aria-labelledby={`${id}-title`}
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="data text-foil/95 uppercase">Contributor Journey</p>
            <h2 id={`${id}-title`} className="h-section mt-3 max-w-[18ch]">
              From first visit to public release.
            </h2>
          </div>
          <p className="max-w-[52ch] text-[0.9375rem] leading-[1.7] text-dust lg:col-span-5">
            Eternal Labs is a coordinated research and engineering ecosystem. People join approved
            projects, receive assigned roles and build together under Core Team direction.
          </p>
        </div>

        <ol className="journey mt-10">
          {journeySteps.map((step) => (
            <li key={step.number} className="journey__step">
              <p className="journey__num data">{step.number}</p>
              <h3 className="journey__title h-sub">{step.title}</h3>
              <p className="journey__body">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <p className="border-l border-foil/45 pl-4 text-[0.9375rem] leading-[1.7] text-starlight/85">
            Applying does not automatically guarantee selection or a particular role. The Core Team
            reviews every application and assigns suitable contributors according to project needs
            and available capacity.
          </p>
          {showDisclosure ? (
            <p className="border-l border-twilight/80 pl-4 text-[0.9375rem] leading-[1.7] text-dust">
              {unpaidDisclosure}
            </p>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap gap-6 text-[0.9375rem]">
          <Link href="/#how-we-build" className="link">
            Read how we build together
          </Link>
          <Link href="/#open-source" className="link">
            Read the open-source commitment
          </Link>
        </div>
      </div>
    </section>
  );
}
