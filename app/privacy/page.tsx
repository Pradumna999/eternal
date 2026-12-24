import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { breadcrumbJsonLd, SITE_LAST_UPDATED, socialMetadata } from "@/lib/seo";
import { absoluteUrl, contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy — Eternal Labs Data & Application Care",
  },
  description:
    "How Eternal Labs collects, uses, and protects your introduction, application details, and optional PDF or DOCX resume. Simple, human, and transparent.",
  alternates: { canonical: "/privacy" },
  ...socialMetadata({
    title: "Privacy Policy — Eternal Labs",
    description: "How Eternal Labs handles application forms, emails, and resumes.",
    path: "/privacy",
  }),
};

const policyItems = [
  {
    title: "What we collect when you apply or write",
    body: "When you submit the application or introduction form on Eternal Labs, we receive the details you enter: your name, email address, age, gender, country, nationality, active-conflict awareness answer, academic or independent background, selected domains and role, skills, introduction, interests and hobbies, fun fact, and any optional links (phone, LinkedIn, GitHub) or resume file (PDF/DOCX).",
  },
  {
    title: "How your information is used",
    body: "Your submission is delivered directly to the Eternal Labs founding team inbox solely to review your interest in collaborating, communicate with you regarding roles or open projects, and coordinate onboarding if there is a mutual fit. The active-conflict awareness question is never used to filter or discriminate in recruitment.",
  },
  {
    title: "No third-party ad tracking or data selling",
    body: "Eternal Labs never sells, rents, or trades contributor, student, or applicant information to third parties, data brokers, or advertisers.",
  },
  {
    title: "Newsletter signups",
    body: "If you subscribe to project or event updates, your email address is used strictly to send occasional announcements about public projects, publications, or online sessions. You may unsubscribe or request removal at any time.",
  },
  {
    title: "Email delivery & security",
    body: "Contact submissions and optional resumes are transmitted over HTTPS and delivered via our transactional email provider directly to our inbox. Please avoid submitting confidential intellectual property or sensitive government IDs through the form.",
  },
  {
    title: "Your right to update or delete data",
    body: `You may request access to, correction of, or deletion of any introduction or resume you have shared by emailing ${contactEmail}.`,
  },
];

export default function PrivacyPage() {
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": absoluteUrl("/privacy#webpage"),
    name: "Privacy Policy — Eternal Labs",
    description: "How Eternal Labs handles application forms, emails, and resumes.",
    url: absoluteUrl("/privacy"),
    dateModified: SITE_LAST_UPDATED,
    inLanguage: "en-GB",
    isPartOf: { "@id": absoluteUrl("/#website") },
    publisher: { "@id": absoluteUrl("/#organization") },
  };
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHeader
        title="Privacy Policy"
        lede="Eternal Labs respects every person who writes to us. This policy explains plainly what information we receive, why we ask for it, and how it is protected."
        aside={
          <p className="data">
            Last updated: <time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
          </p>
        }
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]">
        <dl className="border-t border-twilight/70">
          {policyItems.map((item) => (
            <div
              key={item.title}
              className="grid gap-4 border-b border-twilight/60 py-7 lg:grid-cols-12 lg:gap-8"
            >
              <dt className="h-sub text-starlight lg:col-span-4">{item.title}</dt>
              <dd className="max-w-[62ch] text-[0.9375rem] leading-[1.72] text-dust lg:col-span-8">
                {item.body}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap gap-6 text-[0.9375rem]">
          <Link href="/terms" className="link">
            Read Terms of Use &amp; Attribution &rarr;
          </Link>
          <Link href="/contact" className="link">
            Contact Eternal Labs &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
