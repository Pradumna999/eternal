import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { JoinTile, LeadMember, MemberTile } from "@/components/team/team-blocks";
import { leadTeam, teamGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "Team",
  description:
    "The young builders, researchers, ex-founders, and strategists uniting under Eternal Labs. Everyone who builds is named, and every contribution is credited.",
  keywords: [
    "Eternal Labs team",
    "Pradumna Eternal Labs",
    "young space engineers",
    "independent AI researchers",
    "student founders collective",
  ],
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Team — Eternal Labs",
    description: "The people uniting under Eternal Labs.",
    url: "/team",
  },
  twitter: {
    card: "summary_large_image",
    title: "Team — Eternal Labs",
    description: "The founding constellation behind Eternal Labs.",
  },
};

export default function TeamPage() {
  const leads = leadTeam;
  const otherGroups = teamGroups.filter(
    (group) => group.key !== "founders" && group.members.length > 0,
  );

  return (
    <>
      <PageHeader
        title="One spark. An intellectual army forming."
        lede="Eternal Labs is built to be powered by ambitious young students, independent researchers, ex-founders, and strategists worldwide — working side by side, deploying real products, and sharing every ounce of credit."
        aside={
          <p>
            One mind cannot build an empire alone. Every collaborator who ships with us takes their
            rightful place on this page.
          </p>
        }
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]" aria-labelledby="founders">
        <h2 id="founders" className="h-section mb-8">
          Founding team
        </h2>

        {leads.length > 0 ? (
          <div
            className={
              leads.length > 1
                ? "grid gap-12 border-t border-twilight/70 pt-9 sm:grid-cols-2"
                : "border-t border-twilight/70 pt-9"
            }
          >
            {leads.map((member) => (
              <div key={member.slug} id={member.slug} className="scroll-mt-32">
                <LeadMember member={member} />
              </div>
            ))}
          </div>
        ) : (
          <p className="border-t border-twilight/70 pt-9 font-display text-[1.4rem] leading-snug text-starlight/85">
            The founding team is forming. Names appear here as they join, not before.
          </p>
        )}
      </section>

      {otherGroups.length > 0 ? (
        <section className="section container-page" aria-labelledby="everyone">
          <h2 id="everyone" className="h-section mb-8">
            Everyone else
          </h2>
          <div className="grid gap-12">
            {otherGroups.map((group) => (
              <div key={group.key}>
                <h3 className="meta mb-4 text-starlight/80">{group.label}</h3>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {group.members.map((member) => (
                    <div key={member.slug} id={member.slug} className="scroll-mt-32">
                      <MemberTile member={member} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="container-page pt-[clamp(1rem,3vw,2rem)]" aria-labelledby="forming">
          <h2 id="forming" className="h-section mb-6">
            Waiting for its co-builders
          </h2>
          <p className="max-w-[58ch] border-t border-twilight/70 pt-6 text-[0.9375rem] leading-[1.7] text-dust">
            Engineers from CS, ECE, and Aerospace; physicists and PhD or B.Sc researchers; BBA, MBA,
            and MCA market strategists; and ex-student founders — as you step in to co-build and
            deploy Eternal Labs products, your name and story belong right here.
          </p>
        </section>
      )}

      <section className="section--tight border-t border-twilight/70 bg-deep/55">
        <div className="container-page grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-1">
            <h2 className="h-section max-w-[14ch]">Build with us</h2>
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">
              Meet remarkable minds from around the world, sharpen your craft on real problems, and
              help lift humanity toward a grander future.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/careers" className="link text-[0.9375rem]">
                Open positions
              </Link>
              <Link href="/contact" className="link text-[0.9375rem]">
                Introduce yourself
              </Link>
            </div>
          </div>
          <JoinTile className="sm:col-span-1" />
        </div>
      </section>
    </>
  );
}
