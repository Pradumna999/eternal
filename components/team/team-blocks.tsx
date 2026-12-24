import Link from "next/link";
import { getDomainByKey } from "@/content/domains";
import type { TeamMember } from "@/lib/content/schema";

function initials(name: string): string {
  const letters = name
    .replace(/[^A-Za-z\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (letters.length === 0) return "—";
  return letters
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

function Monogram({ member, size = "sm" }: { member: TeamMember; size?: "sm" | "lg" }) {
  const dimension = size === "lg" ? "h-24 w-24 text-[1.75rem]" : "h-14 w-14 text-[1.05rem]";
  return (
    <span
      aria-hidden="true"
      className={`${dimension} flex shrink-0 items-center justify-center border border-twilight bg-deep/60 font-display tracking-[-0.01em] text-starlight/80`}
    >
      {initials(member.name)}
    </span>
  );
}

function linksFor(member: TeamMember) {
  if (!member.links) return [];
  return [
    { label: "GitHub", href: member.links.github },
    { label: "LinkedIn", href: member.links.linkedin },
    { label: "Scholar", href: member.links.scholar },
    { label: "Website", href: member.links.site },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));
}

function MemberMeta({ member }: { member: TeamMember }) {
  const domains = member.domains
    .map((domain) => getDomainByKey(domain)?.shortName)
    .filter(Boolean)
    .join(", ");
  const links = linksFor(member);

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.8125rem] text-dust">
      {domains ? <span>{domains}</span> : null}
      {links.map((link) => (
        <a key={link.label} href={link.href} className="link" rel="me noopener noreferrer">
          {link.label}
        </a>
      ))}
    </div>
  );
}

export function LeadMember({ member }: { member: TeamMember }) {
  return (
    <article className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
      <Monogram member={member} size="lg" />
      <div className="min-w-0">
        <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.02] tracking-[-0.022em]">
          {member.name}
        </h3>
        <p className="meta mt-2 text-foil/90">{member.role}</p>
        <p className="mt-4 max-w-[52ch] text-[0.9375rem] leading-relaxed text-dust">{member.bio}</p>
        <MemberMeta member={member} />
      </div>
    </article>
  );
}

export function MemberTile({ member }: { member: TeamMember }) {
  return (
    <article className="border-t border-twilight/70 pt-5">
      <div className="flex items-start gap-4">
        <Monogram member={member} />
        <div className="min-w-0">
          <h3 className="text-[1.0625rem] leading-tight font-semibold tracking-[-0.008em]">
            {member.name}
          </h3>
          <p className="meta mt-1">{member.role}</p>
        </div>
      </div>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-dust">{member.bio}</p>
      <MemberMeta member={member} />
    </article>
  );
}

export function JoinTile({ className = "" }: { className?: string }) {
  return (
    <div className={`border-t border-foil/40 pt-5 ${className}`}>
      <p className="font-display text-[1.35rem] leading-[1.25] tracking-[-0.015em] text-starlight">
        Your name belongs on what we build next.
      </p>
      <p className="mt-2 max-w-[36ch] text-[0.9375rem] leading-relaxed text-dust">
        Every line of research, code, and strategy deployed at Eternal Labs carries full credit for
        the minds who shaped it.
      </p>
      <div className="mt-4 flex flex-wrap gap-5">
        <Link href="/careers" className="link inline-block text-[0.9375rem]">
          Explore open roles
        </Link>
        <Link href="/contact" className="link inline-block text-[0.9375rem]">
          Introduce yourself
        </Link>
      </div>
    </div>
  );
}
