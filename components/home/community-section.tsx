import Link from "next/link";
import { site } from "@/content/site";

export function CommunitySection() {
  return (
    <section
      className="section border-t border-twilight/70 bg-deep/55"
      aria-labelledby="community-title"
    >
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="community-title" className="h-section max-w-[14ch]">
              No mind left isolated.
            </h2>
            <p className="mt-5 max-w-[42ch] text-[0.9375rem] leading-[1.7] text-dust">
              Too many brilliant thinkers work in isolation without peers who share their fire.
              Eternal Labs gathers disconnected students, researchers, and builders across every
              continent into one warm, global sanctuary.
            </p>
            <Link href="/community" className="link mt-6 inline-block text-[0.9375rem]">
              Enter our global community
            </Link>
          </div>

          <div className="lg:col-span-7">
            <dl className="border-t border-twilight/70">
              {site.communityWays.map((way) => (
                <div
                  key={way.title}
                  className="grid gap-2 border-b border-twilight/60 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <dt className="text-[0.9375rem] font-semibold tracking-[-0.008em] text-starlight">
                    {way.title}
                  </dt>
                  <dd className="max-w-[46ch] text-[0.9375rem] leading-[1.7] text-dust">
                    {way.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
