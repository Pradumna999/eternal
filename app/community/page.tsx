import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { FaqSection } from "@/components/seo/faq-section";
import { PageHeader } from "@/components/site/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { domains } from "@/content/domains";
import { site } from "@/content/site";
import { eventsUpcoming } from "@/lib/content";
import { formatDateTime } from "@/lib/format";
import {
  breadcrumbJsonLd,
  BROAD_DISCOVERY_KEYWORDS,
  SITE_LAST_UPDATED,
  socialMetadata,
  type FaqItem,
} from "@/lib/seo";
import { absoluteUrl, communityUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Global Science, Space & AI Youth Community — Eternal Labs",
  },
  description:
    "Connect with young innovators, school and college students, and researchers across Space, Science, and AI in Eternal Labs' global collaborative community.",
  keywords: [
    ...BROAD_DISCOVERY_KEYWORDS,
    "Eternal Labs community",
    "global student researchers",
    "open space and AI collaboration",
    "science working groups",
    "independent researcher community",
  ],
  alternates: { canonical: "/community" },
  ...socialMetadata({
    title: "Global Science, Space & AI Youth Community — Eternal Labs",
    description: "Uniting the next generation across borders to build for humanity.",
    path: "/community",
  }),
};

const communityFaqs: readonly FaqItem[] = [
  {
    question: "Is there any fee to join the Eternal Labs community?",
    answer:
      "No. Collaboration at Eternal Labs is completely free and open across every time zone. All roles are currently unpaid and voluntary. Curiosity, integrity, and willingness to learn or contribute are the only entry requirements.",
  },
  {
    question: "How do I start collaborating today?",
    answer:
      "Explore our active projects (Astral, Chronos, and LoRA quantization research), review open roles on the Careers page, and submit an introduction on our Contact page with your chosen domains and interests. The Core Team reviews applications and assigns project roles according to needs and available capacity; applying does not guarantee selection or a particular role.",
  },
];

export default function CommunityPage() {
  const communityJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": absoluteUrl("/community#webpage"),
    name: "Global Science, Space & AI Youth Community — Eternal Labs",
    description:
      "Connect with young innovators, school and college students, and researchers across Space, Science, and AI in Eternal Labs' global collaborative community.",
    url: absoluteUrl("/community"),
    dateModified: SITE_LAST_UPDATED,
    inLanguage: "en-GB",
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#organization") },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl("/opengraph-image"),
      width: 1200,
      height: 630,
    },
  };
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Community", path: "/community" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(communityJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHeader
        title="A global sanctuary for the next generation of minds."
        lede="Innovation does not belong exclusively to elite institutions. Eternal Labs welcomes school students, fresher college students, working professionals, and independent innovators into disciplined, collaborative circles across Space, Science, and AI."
        aside={
          <div className="space-y-2">
            <p>
              Equal opportunity across Science, Commerce, Engineering, Arts, and Humanities — united
              by curiosity and integrity.
            </p>
            <p className="data">
              Last updated: <time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
            </p>
          </div>
        }
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]" aria-labelledby="how">
        <div className="mb-8 grid gap-5 lg:grid-cols-12 lg:items-end">
          <h2 id="how" className="h-section lg:col-span-5">
            How collaboration works
          </h2>
          <p className="max-w-[54ch] text-[0.9375rem] leading-[1.7] text-dust lg:col-span-7">
            Eternal Labs is a coordinated research and engineering ecosystem, not a discussion group
            where everyone independently pursues unrelated ideas. The Core Team defines project
            direction, contributors are assigned roles, and teams build together.{" "}
            <Link href="/#how-we-build" className="link">
              Read how we build together
            </Link>
            .
          </p>
        </div>
        <dl className="grid gap-x-12 gap-y-0 sm:grid-cols-2">
          {site.communityWays.map((way) => (
            <div key={way.title} className="border-t border-twilight/70 py-7">
              <dt className="h-sub">{way.title}</dt>
              <dd className="mt-2 max-w-[46ch] text-[0.9375rem] leading-[1.7] text-dust">
                {way.body}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section--tight border-t border-twilight/70 bg-deep/55" aria-labelledby="space">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 id="space" className="h-section max-w-[16ch]">
              The community space
            </h2>
            {communityUrl ? (
              <p className="mt-4 max-w-[50ch] text-[0.9375rem] leading-[1.7] text-dust">
                Discord is the community space for announcements and collaboration. Projects,
                questions and sessions are discussed there between calls. Project work itself
                happens in assigned teams under Core Team coordination.
              </p>
            ) : (
              <p className="mt-4 max-w-[50ch] text-[0.9375rem] leading-[1.7] text-dust">
                Discord will be the community space for announcements and collaboration. The invite
                link will be posted here when it exists, and the newsletter is the other way to hear
                about it first. Project work happens in assigned teams under Core Team coordination.
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            {communityUrl ? (
              <a href={communityUrl} className="btn btn--primary" rel="noreferrer noopener">
                Join us on Discord
              </a>
            ) : (
              <Link href="/careers" className="btn btn--primary">
                Apply Now
              </Link>
            )}
            <Link href="/contact" className="btn btn--quiet">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <section className="section container-page" aria-labelledby="working-groups">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="working-groups" className="h-section max-w-[12ch]">
              Working groups
            </h2>
            <p className="mt-4 max-w-[32ch] text-[0.9375rem] leading-[1.7] text-dust">
              One per domain. They meet when there is work to review, not to fill a calendar.
            </p>
          </div>
          <div className="lg:col-span-8">
            <ul className="border-t border-twilight/70">
              {domains.map((domain) => (
                <li key={domain.key} className="border-b border-twilight/60">
                  <Link
                    href={`/${domain.path}`}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5"
                  >
                    <span className="font-display text-[1.3rem] leading-tight tracking-[-0.015em] text-starlight">
                      {domain.name}
                    </span>
                    <span className="text-[0.875rem] text-dust">{domain.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="section border-t border-twilight/70 bg-deep/55"
        aria-labelledby="events"
      >
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="events" className="h-section">
              Events
            </h2>
            <p className="mt-4 max-w-[32ch] text-[0.9375rem] leading-[1.7] text-dust">
              Online sessions and science events, open to anyone who wants to attend.
            </p>
          </div>
          <div className="lg:col-span-8">
            {eventsUpcoming.length > 0 ? (
              <ul className="border-t border-twilight/70">
                {eventsUpcoming.map((event) => (
                  <li key={event.slug} className="border-b border-twilight/60 py-6">
                    <p className="data">{formatDateTime(event.date)}</p>
                    <h3 className="mt-1 font-display text-[1.4rem] leading-tight tracking-[-0.015em]">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] text-dust">
                      {event.topic}, with {event.speaker}
                    </p>
                    {event.registrationUrl ? (
                      <a
                        href={event.registrationUrl}
                        className="link mt-3 inline-block text-[0.9375rem]"
                        rel="noreferrer noopener"
                      >
                        Register
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                action={
                  <Link href="/contact" className="link text-[0.9375rem]">
                    Be the first to know
                  </Link>
                }
              >
                Our inaugural global science and build gathering is coming soon — join our circle so
                you do not miss the room when the doors open.
              </EmptyState>
            )}
          </div>
        </div>
      </section>

      <FaqSection
        id="community-faq"
        heading="Community FAQ."
        items={communityFaqs}
        surface="deep"
      />

      <section className="section container-page" aria-labelledby="newsletter">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="newsletter" className="h-section max-w-[14ch]">
              Hear when it starts
            </h2>
            <p className="mt-4 max-w-[38ch] text-[0.9375rem] leading-[1.7] text-dust">
              A short note when the first project goes public, when there is an event, or when
              something is worth reading. Nothing in between.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
