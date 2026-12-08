import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { JoinTile, LeadMember, MemberTile } from "@/components/team/team-blocks";
import { leadTeam, teamGroups } from "@/lib/content";

export const metadata: Metadata = {
  title: "Team",
  description:
    "The people building Eternal Labs: founders, the core team, advisors and contributors. Everyone is named, and everyone's work is visible.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Team — Eternal Labs",
    description: "The people building Eternal Labs.",
    url: "/team",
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
        title="Team"
        lede="A small founding team, formed in the open. Everyone here is named, and every contribution is credited."
        aside={
          <p>
            The team is still forming. Roles are added as people join rather than as placeholders.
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
            Still forming
          </h2>
          <p className="max-w-[56ch] border-t border-twilight/70 pt-6 text-[0.9375rem] leading-[1.7] text-dust">
            Core roles, advisors and contributors will be listed here as the lab grows. Until then,
            the opening is wide: if you want to help build this, say so.
          </p>
        </section>
      )}

      <section className="section--tight border-t border-twilight/70 bg-deep/55">
        <div className="container-page grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-1">
            <h2 className="h-section max-w-[12ch]">Join us</h2>
            <p className="mt-4 max-w-[32ch] text-[0.9375rem] leading-[1.7] text-dust">
              We are looking for people who can work independently, write clearly, and show their
              reasoning.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/contact" className="link text-[0.9375rem]">
                Introduce yourself
              </Link>
              <Link href="/careers" className="link text-[0.9375rem]">
                Open positions
              </Link>
            </div>
          </div>
          <JoinTile className="sm:col-span-1" />
        </div>
      </section>
    </>
  );
}
