import { site } from "@/content/site";

export function MissionSection() {
  return (
    <section className="section border-t border-twilight/70" aria-labelledby="mission-title">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="mission-title" className="h-section max-w-[14ch]">
              {site.missionHeading}
            </h2>
            <p className="mt-5 max-w-[36ch] text-[0.9375rem] leading-relaxed text-dust">
              {site.parentModelBody}
            </p>
            <p className="mt-4 max-w-[36ch] border-l border-foil/45 pl-4 text-[0.9375rem] leading-relaxed text-starlight/85">
              {site.nextGenBody}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-x-10 sm:grid-cols-2">
              {site.commitments.map((commitment, index) => (
                <div key={commitment.title} className="border-t border-twilight/70 py-7">
                  <p className="data text-foil/90">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="h-sub mt-2 text-starlight">{commitment.title}</h3>
                  <p className="mt-3 max-w-[42ch] text-[0.9375rem] leading-[1.7] text-dust">
                    {commitment.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
