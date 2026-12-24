import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms/contact-form";
import { ContributionsNote } from "@/components/governance/contributions-note";
import { PageHeader } from "@/components/site/page-header";
import {
  breadcrumbJsonLd,
  BROAD_DISCOVERY_KEYWORDS,
  SITE_LAST_UPDATED,
  socialMetadata,
} from "@/lib/seo";
import { absoluteUrl, communityUrl, contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Apply & Collaborate with Eternal Labs — Contact Us",
  },
  description:
    "Apply to Eternal Labs or introduce yourself to founder Pradumna Singh. Choose your Space, Science, or AI role and upload an optional resume in one click.",
  keywords: [
    ...BROAD_DISCOVERY_KEYWORDS,
    "Apply to Eternal Labs",
    "Contact Eternal Labs",
    "Pradumna Singh contact",
    "space technology startup application",
    "AI research application",
    "STEM student collaboration",
  ],
  alternates: { canonical: "/contact" },
  ...socialMetadata({
    title: "Apply & Collaborate with Eternal Labs — Contact Us",
    description: "Introduce yourself and apply to co-build Space, Science, and AI at Eternal Labs.",
    path: "/contact",
  }),
};

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": absoluteUrl("/contact#webpage"),
    name: "Apply & Collaborate with Eternal Labs",
    description:
      "Apply to Eternal Labs or introduce yourself to founder Pradumna Singh. Choose your Space, Science, or AI role and upload an optional resume.",
    url: absoluteUrl("/contact"),
    dateModified: SITE_LAST_UPDATED,
    inLanguage: "en-GB",
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#organization") },
    mainEntity: { "@id": absoluteUrl("/#organization") },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl("/opengraph-image"),
      width: 1200,
      height: 630,
    },
  };
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <PageHeader
        title="Take your seat in Eternal Labs."
        lede="School student, college fresher, working professional, or independent innovator — tell us who you are, which role speaks to your strengths, and what you hope to build for humanity."
        aside={
          <p>
            Projects are directed by our Core Team and matched to your chosen role. Every note is
            read personally by our team.
          </p>
        }
      />

      <ContributionsNote id="contact-contributions" />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <ContactForm submitLabel="Send application & introduction" />
          </div>

          <aside className="lg:col-span-3 lg:col-start-10" aria-labelledby="contact-details">
            <h2 id="contact-details" className="meta text-starlight/80">
              Direct
            </h2>
            <ul className="mt-4 flex flex-col gap-4 text-[0.9375rem] leading-relaxed">
              <li>
                {contactEmail ? (
                  <>
                    <span className="block text-dust">Email</span>
                    <a href={`mailto:${contactEmail}`} className="link">
                      {contactEmail}
                    </a>
                  </>
                ) : (
                  <>
                    <span className="block text-dust">Email</span>
                    <span className="text-starlight/85">
                      The public address is being set up. The form reaches the same inbox.
                    </span>
                  </>
                )}
              </li>
              <li>
                <span className="block text-dust">Community</span>
                {communityUrl ? (
                  <a href={communityUrl} className="link" rel="noreferrer noopener">
                    Open the community space
                  </a>
                ) : (
                  <span className="text-starlight/85">
                    The community link will be posted here when it exists.{" "}
                    <Link href="/community" className="link">
                      What collaboration looks like
                    </Link>
                  </span>
                )}
              </li>
              <li>
                <span className="block text-dust">Open roles</span>
                <Link href="/careers" className="link">
                  See what the lab is hiring for
                </Link>
              </li>
              <li>
                <span className="block text-dust">What happens next</span>
                <span className="text-starlight/85">
                  No automated rejections. A human reads your note, and if our sparks align, we
                  reply directly to start building together.
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
