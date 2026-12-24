import { ETERNAL_GITHUB_REPO_URL } from "@/lib/seo";
import {
  openSourceDeliverables,
  openSourcePrinciples,
  releaseStatus,
} from "@/content/governance";

export function OpenSourceSection({ id = "open-source" }: { id?: string }) {
  return (
    <section
      id={id}
      className="section border-t border-twilight/70 bg-deep/55"
      aria-labelledby={`${id}-title`}
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="data text-foil/95 uppercase">Open Source &amp; Public Access</p>
            <h2 id={`${id}-title`} className="h-section mt-3 max-w-[18ch]">
              Built together. Released for everyone.
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-5">
            <p className="max-w-[50ch] text-[0.9375rem] leading-[1.7] text-starlight/85">
              Every completed project should contribute something beyond the organisation itself.
              Eternal Labs is committed to building in public and making its completed work
              accessible to everyone.
            </p>
            <p className="max-w-[50ch] text-[0.9375rem] leading-[1.7] text-dust">
              The objective is not just to build something for Eternal Labs. The objective is to
              create useful technology and scientific knowledge that can benefit the wider
              community — so students, independent developers, researchers and other innovators can
              inspect, learn from, reproduce, use and improve the work.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h3 className="h-sub text-starlight">What completed projects are meant to release</h3>
            <ul className="opensource-list mt-5">
              {openSourceDeliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5 max-w-[46ch] text-[0.9375rem] leading-[1.7] text-dust">
              Where a project contains material that cannot legally or safely be redistributed, the
              eligible source code will be published with documentation and alternative access
              instructions.
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="h-sub text-starlight">Open-source principles</h3>
            <ol className="principles-list mt-5">
              {openSourcePrinciples.map((item, index) => (
                <li key={item}>
                  <span className="data text-foil/90" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="release mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h3 className="h-sub text-starlight">Release status</h3>
            <p className="data">Updated as work becomes public</p>
          </div>
          <p className="mt-3 max-w-[64ch] text-[0.9375rem] leading-[1.7] text-dust">
            We do not call a project open-source before its repository, licence and release are
            actually available. This is the current state.
          </p>

          <ul className="mt-5">
            {releaseStatus.map((item) => (
              <li key={item.name} className="release-row">
                <span className="text-[0.9375rem] font-semibold tracking-[-0.008em] text-starlight">
                  {item.name}
                </span>
                <span
                  className={`release-status ${
                    item.status === "Public" ? "release-status--public" : "release-status--pending"
                  }`}
                >
                  {item.status}
                </span>
                <span className="max-w-[52ch] text-[0.875rem] leading-[1.6] text-dust">
                  {item.detail}
                  {"href" in item && item.href ? (
                    <>
                      {" "}
                      <a
                        href={item.href}
                        className="link"
                        rel="noreferrer noopener"
                      >
                        {item.linkLabel} &rarr;
                      </a>
                    </>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.875rem] text-dust">
            <span>
              One public repository exists today: the site you are reading, under Apache-2.0.
            </span>
            <a href={ETERNAL_GITHUB_REPO_URL} className="link" rel="noreferrer noopener">
              github.com/Pradumna999/eternal
            </a>
          </p>
        </div>

        <div className="mt-12 grid gap-5 border-t border-twilight/70 pt-8 lg:grid-cols-12">
          <p className="max-w-[52ch] font-display text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.3] tracking-[-0.015em] text-starlight lg:col-span-7">
            Meaningful innovation grows stronger when knowledge and technology are shared.
          </p>
          <p className="max-w-[44ch] text-[0.9375rem] leading-[1.7] text-dust lg:col-span-5">
            Project repositories, licences, documentation and release notes will appear here as
            they become real. Nothing on this page is a promise that a specific project has already
            shipped.
          </p>
        </div>
      </div>
    </section>
  );
}
