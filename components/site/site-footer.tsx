import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { domains } from "@/content/domains";
import { site } from "@/content/site";
import { communityUrl, contactEmail } from "@/lib/site";

const siteLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/careers", label: "Careers" },
  { href: "/research", label: "Research" },
  { href: "/community", label: "Community" },
  { href: "/team", label: "Team" },
  { href: "/about", label: "About" },
  { href: "/about#operating-model", label: "How we operate" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-twilight/70 bg-void">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-[38ch] font-display text-[1.375rem] leading-[1.25] tracking-[-0.015em] text-starlight/95">
              {site.missionLine}
            </p>
            <p className="meta mt-6 max-w-[44ch]">{site.statusLine}</p>
          </div>

          <nav aria-label="Domains" className="lg:col-span-3">
            <h2 className="meta text-starlight/80">Domains</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {domains.map((domain) => (
                <li key={domain.path}>
                  <Link href={`/${domain.path}`} className="link text-[0.9375rem]">
                    {domain.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Site" className="lg:col-span-2">
            <h2 className="meta text-starlight/80">Site</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link text-[0.9375rem]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="meta text-starlight/80">Elsewhere</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-[0.9375rem]">
              <li>
                <a
                  href="https://github.com/Pradumna999/eternal"
                  className="link"
                  rel="noreferrer noopener"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Pradumna999"
                  className="link"
                  rel="me noreferrer noopener"
                >
                  Founder GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/pradumna-s-989177344/"
                  className="link"
                  rel="me noreferrer noopener"
                >
                  Founder LinkedIn
                </a>
              </li>
              <li>
                {communityUrl ? (
                  <a href={communityUrl} className="link" rel="noreferrer noopener">
                    Join us on Discord
                  </a>
                ) : (
                  <span className="text-dust">Discord invite soon</span>
                )}
              </li>
              <li>
                {contactEmail ? (
                  <a href={`mailto:${contactEmail}`} className="link">
                    {contactEmail}
                  </a>
                ) : (
                  <span className="text-dust">Contact address soon</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-twilight/50 pt-6 text-[0.8125rem] leading-relaxed text-dust sm:flex-row sm:items-start sm:justify-between">
          <p>
            © {new Date().getFullYear()} Eternal Labs · Founded by{" "}
            <Link href="/team#pradumna" className="link">
              Pradumna Singh
            </Link>{" "}
            ·{" "}
            <Link href="/privacy" className="link">
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/terms" className="link">
              Terms
            </Link>
          </p>
          <p className="max-w-[48ch]">
            Every visual on this site — the star field, the horizon, and the domain diagrams — is
            crafted in code; every open scientific dataset and every human contributor is credited
            where their work shines.
          </p>
        </div>
      </div>
    </footer>
  );
}
