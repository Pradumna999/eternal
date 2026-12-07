import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "The vision, mission and working principles behind Eternal Labs: a human future beyond Earth, built in the open by people who show their work.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Eternal Labs",
    description: "Vision, mission and principles.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="A future that is not confined to one planet."
        lede={site.visionBody}
        aside={<p>{site.statusLine}</p>}
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]" aria-labelledby="vision">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="vision" className="h-section lg:col-span-4">
            Vision
          </h2>
          <div className="space-y-6 lg:col-span-8">
            <p className="max-w-[60ch] text-[1.0625rem] leading-[1.72] text-starlight/85">
              The long future of our species lies in the vast expanse of the universe. That is not a
              slogan about escape; it is a description of where a civilization that survives long
              enough ends up. Getting there is a scientific and engineering problem, and it is also a
              problem of who gets to take part.
            </p>
            <p className="max-w-[60ch] text-[0.9375rem] leading-[1.72] text-dust">
              Eternal Labs is an attempt to work on both at once: serious technical work on space
              technology, AI and materials, in an environment where young people can contribute to
              real projects rather than admire them from outside.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-twilight/70 bg-deep/55" aria-labelledby="mission">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 id="mission" className="h-section lg:col-span-4">
              {site.missionHeading}
            </h2>
            <div className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
              {site.commitments.map((commitment) => (
                <div key={commitment.title} className="border-t border-twilight/70 py-6">
                  <h3 className="h-sub">{commitment.title}</h3>
                  <p className="mt-2 max-w-[42ch] text-[0.9375rem] leading-[1.7] text-dust">
                    {commitment.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section container-page" aria-labelledby="principles">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="principles" className="h-section">
              Principles
            </h2>
            <p className="mt-4 max-w-[32ch] text-[0.9375rem] leading-[1.7] text-dust">
              Four rules the lab is held to, including when they make the work slower.
            </p>
          </div>
          <dl className="lg:col-span-8">
            {site.principles.map((principle) => (
              <div key={principle.title} className="border-t border-twilight/70 py-6">
                <dt className="h-sub">{principle.title}</dt>
                <dd className="mt-2 max-w-[56ch] text-[0.9375rem] leading-[1.7] text-dust">
                  {principle.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section--tight border-t border-twilight/70 bg-deep/55">
        <div className="container-page flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[52ch] font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.25] tracking-[-0.015em]">
            {site.statusLine}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn--primary">
              Work with us
            </Link>
            <Link href="/community" className="btn btn--quiet">
              Join the community
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
