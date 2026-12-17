import Link from "next/link";
import { JoinTile, LeadMember, MemberTile } from "@/components/team/team-blocks";
import { leadTeam, otherTeam } from "@/lib/content";

export function TeamSection() {
  const leads = leadTeam;
  const others = otherTeam;

  return (
    <section className="section border-t border-twilight/70" aria-labelledby="team-title">
      <div className="container-page">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="team-title" className="h-section">
              Leadership &amp; Collaborators
            </h2>
            <p className="mt-4 max-w-[56ch] text-[0.9375rem] leading-[1.7] text-dust">
              Our Core Team sets project direction and assigns structured roles across engineering,
              science, analytics, community, and design — uniting school, college, professional,
              and independent talent with visible authorship.
            </p>
          </div>
          <div className="flex flex-wrap gap-6">
            <Link href="/careers" className="link text-[0.9375rem]">
              See open roles
            </Link>
            <Link href="/team" className="link text-[0.9375rem]">
              Meet the team
            </Link>
          </div>
        </div>

        {leads.length > 0 ? (
          <div
            className={
              leads.length > 1
                ? "grid gap-10 border-t border-twilight/70 pt-8 sm:grid-cols-2"
                : "border-t border-twilight/70 pt-8"
            }
          >
            {leads.map((member) => (
              <LeadMember key={member.slug} member={member} />
            ))}
          </div>
        ) : (
          <p className="border-t border-twilight/70 pt-8 font-display text-[1.4rem] leading-snug text-starlight/85">
            The founding team is forming. Names appear here as they join, not before.
          </p>
        )}

        {others.length > 0 ? (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((member) => (
              <MemberTile key={member.slug} member={member} />
            ))}
            <JoinTile />
          </div>
        ) : (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <p className="text-[0.9375rem] leading-[1.7] text-dust sm:col-span-1">
              From CTOs, Aerospace, AI/ML, Software, and Materials Researchers to Physics &amp; Math
              scholars, Analysts, Testers, Community &amp; Social Media teams, and Student Pathways —
              every contributor is named here.
            </p>
            <JoinTile className="sm:col-span-1 lg:col-start-3" />
          </div>
        )}
      </div>
    </section>
  );
}
