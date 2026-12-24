"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/site/logo";
import { domains } from "@/content/domains";
import { communityUrl } from "@/lib/site";

const siteLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/careers", label: "Careers" },
  { href: "/community", label: "Community" },
  { href: "/team", label: "Team" },
];

const domainLinks = domains.map((domain) => ({
  href: `/${domain.path}`,
  label: domain.shortName,
  name: domain.name,
}));

function useHeaderState() {
  const pathname = usePathname();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;

    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolledPastHero(window.scrollY > window.innerHeight * 1.12);
    };
    const onScroll = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return pathname !== "/" || scrolledPastHero;
}

export function SiteHeader() {
  const pathname = usePathname();
  const solid = useHeaderState();
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50" data-state={solid ? "solid" : "transparent"}>
      <div
        className="nav-surface relative z-50 border-b"
        data-state={solid ? "solid" : "transparent"}
        style={{ transition: "background-color 280ms ease, border-color 280ms ease" }}
      >
        <div className="container-page flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-8">
            {domainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="nav-link"
                title={link.name}
              >
                {link.label}
              </Link>
            ))}
            {siteLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="nav-link"
              >
                {link.label}
              </Link>
            ))}
            {communityUrl ? (
              <a
                href={communityUrl}
                className="nav-link"
                target="_blank"
                rel="noreferrer noopener"
              >
                Discord
              </a>
            ) : null}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn btn--primary hidden h-10 min-h-10 lg:inline-flex">
              Apply Now
            </Link>
            <button
              ref={triggerRef}
              type="button"
              className="menu-button lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden="true" className="menu-button__bars" data-open={open}>
                <span />
                <span />
              </span>
              <span aria-hidden="true" className="text-[0.8125rem] tracking-normal">
                {open ? "Close" : "Menu"}
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-void pt-[var(--nav-h)] lg:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="container-page pb-16 pt-8">
              <nav aria-label="Domains" className="flex flex-col">
                {domains.map((domain) => (
                  <Link
                    key={domain.path}
                    href={`/${domain.path}`}
                    onClick={closeMenu}
                    className="flex items-baseline justify-between gap-4 border-b border-twilight/80 py-5"
                  >
                    <span className="font-display text-[1.75rem] leading-none tracking-[-0.02em]">
                      {domain.name}
                    </span>
                    <span className="data hidden text-right sm:block">{domain.tagline}</span>
                  </Link>
                ))}
              </nav>

              <nav aria-label="Pages" className="mt-8 flex flex-col">
                {[...siteLinks, { href: "/research", label: "Research" }, { href: "/about", label: "About" }].map(
                  (link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      className="border-b border-twilight/50 py-3 text-[1.0625rem] text-dust transition-colors hover:text-starlight"
                    >
                      {link.label}
                    </Link>
                  ),
                )}
              </nav>

              <div className="mt-10 flex flex-col gap-4">
                <Link href="/contact" onClick={closeMenu} className="btn btn--primary w-full">
                  Apply Now
                </Link>
                {communityUrl ? (
                  <a
                    href={communityUrl}
                    className="btn btn--quiet w-full"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Join Our Discord Community
                  </a>
                ) : (
                  <Link href="/community" onClick={closeMenu} className="btn btn--quiet w-full">
                    Join the community
                  </Link>
                )}
                <Link href="/contact" onClick={closeMenu} className="link self-start text-[0.9375rem]">
                  Get in touch
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
