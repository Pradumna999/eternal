import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Eternal Labs is an original parent company turning bold research in Space Technology, Science & Materials Discovery, and AI into standalone products — uniting disconnected young minds worldwide to uplift humanity.",
  keywords: [
    "About Eternal Labs",
    "space technology startup",
    "materials discovery lab",
    "independent AI research",
    "humanity future beyond Earth",
    "global research collaboration",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Eternal Labs",
    description: "One parent home for Space, Science & Materials, AI, and global young minds.",
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About — Eternal Labs",
    description: "The vision and principles behind Eternal Labs.",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="A home where bold ideas grow into worlds."
        lede={site.visionBody}
        aside={<p>{site.statusLine}</p>}
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]" aria-labelledby="vision">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="vision" className="h-section lg:col-span-4">
            {site.parentModelHeading}
          </h2>
          <div className="space-y-6 lg:col-span-8">
            <p className="max-w-[60ch] text-[1.0625rem] leading-[1.72] text-starlight/85">
              {site.parentModelBody}
            </p>
            <p className="max-w-[60ch] text-[0.9375rem] leading-[1.72] text-dust">
              Around the world, extraordinary young students, engineers, scientists, and thinkers
              work in isolation — dreaming of breakthroughs in AI, materials, and spaceflight with
              no unified home to build them together. Eternal Labs brings those disconnected
              intellectuals into one borderless sanctuary where real milestones are shipped side by
              side, deployed into products, and credited to every soul who built them.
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
              The vows that keep Eternal Labs warm, fearless, honest, and worthy of the minds who
              join it.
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
            <Link href="/careers" className="btn btn--primary">
              Join the mission
            </Link>
            <Link href="/community" className="btn btn--quiet">
              Enter the community
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
