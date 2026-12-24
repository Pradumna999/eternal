import { BuildProcess } from "@/components/governance/build-process";
import {
  assignmentFactors,
  coreTeamResponsibilities,
  organisationalModel,
  workingStructure,
} from "@/content/governance";

export function OperatingModel({ id = "how-we-build" }: { id?: string }) {
  return (
    <section
      id={id}
      className="section border-t border-twilight/70"
      aria-labelledby={`${id}-title`}
    >
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="data text-foil/95 uppercase">Operating Model</p>
            <h2 id={`${id}-title`} className="h-section mt-3 max-w-[14ch]">
              Core Team direction. Shared work. Public results.
            </h2>
            <p className="mt-5 max-w-[38ch] text-[0.9375rem] leading-[1.7] text-dust">
              Eternal Labs follows a structured, collaborative project-development model. People
              join a coordinated research and engineering ecosystem — not a discussion group where
              everyone independently pursues unrelated ideas.
            </p>
            <p className="mt-4 max-w-[38ch] border-l border-foil/45 pl-4 text-[0.9375rem] leading-[1.7] text-starlight/85">
              Projects and their research directions are decided by the Eternal Labs Core Team.
              Contributors join established or approved initiatives and work collaboratively under
              Core Team coordination.
            </p>
          </div>

          <div className="space-y-10 lg:col-span-8">
            <div>
              <h3 className="h-sub text-starlight">The Core Team is responsible for:</h3>
              <ul className="bull-list mt-4 grid gap-x-8 sm:grid-cols-2">
                {coreTeamResponsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="h-sub text-starlight">How contributor roles are assigned</h3>
              <p className="mt-3 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-dust">
                Contributors do not independently launch or determine the official direction of
                organisational projects. Once someone joins, their role and responsibilities are
                assigned based on:
              </p>
              <ul className="bull-list mt-4 grid gap-x-8 sm:grid-cols-2">
                {assignmentFactors.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-dust">
                Each contributor receives an appropriate position, responsibilities and work inside
                their assigned project, and works directly with the Core Team and other assigned
                team members.
              </p>
            </div>

            <div>
              <h3 className="h-sub text-starlight">The working structure encourages</h3>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Working structure">
                {workingStructure.map((item) => (
                  <li
                    key={item}
                    className="border border-twilight/80 bg-deep/60 px-3 py-1.5 text-[0.8125rem] leading-snug text-starlight/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="data text-foil/95 uppercase">Process</p>
            <h2 className="h-section mt-3 max-w-[14ch]">How We Build Together</h2>
          </div>
          <p className="max-w-[52ch] text-[0.9375rem] leading-[1.7] text-dust lg:col-span-6 lg:justify-self-end">
            Five stages, from the first research question to a public release. Select a stage to
            read what happens, who leads it and what it produces.
          </p>
        </div>

        <div className="mt-8">
          <BuildProcess />
        </div>

        <p className="mt-12 max-w-[68ch] border-l border-foil/50 pl-5 font-display text-[clamp(1.3rem,2.1vw,1.7rem)] leading-[1.35] tracking-[-0.012em] text-starlight">
          {organisationalModel}
        </p>
      </div>
    </section>
  );
}
