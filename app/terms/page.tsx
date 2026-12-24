import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { breadcrumbJsonLd, SITE_LAST_UPDATED, socialMetadata } from "@/lib/seo";
import { absoluteUrl, contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Terms of Use & Attribution — Eternal Labs Principles",
  },
  description:
    "Terms of use, open scientific attribution rules, and computational research caveats for Eternal Labs projects, websites, and collaborations.",
  alternates: { canonical: "/terms" },
  ...socialMetadata({
    title: "Terms of Use — Eternal Labs",
    description: "Terms of use, attribution standards, and scientific caveats.",
    path: "/terms",
  }),
};

const termsItems = [
  {
    title: "Purpose & informational accuracy",
    body: "Eternal Labs publishes project records, technical notes, and open research across Space Technology, Science & Materials Discovery, and Artificial Intelligence. Unless explicitly marked as peer-reviewed or certified, research models and prototypes (including Astral, Chronos, and LoRA quantization studies) are presented for scientific inquiry and are not flight-certified or clinically/industrially warranted.",
  },
  {
    title: "Visible authorship & attribution",
    body: "Contributors who co-build projects, author papers, or create designs and tools within Eternal Labs retain visible credit for their contributions. Public datasets and external scientific archives referenced on this site (including NASA, ESA, CelesTrak, Space-Track, MAST, PopQA, LEVIR-CD, Copernicus, Materials Project, OQMD, and NOMAD) belong to their respective institutions; listing them implies no affiliation or endorsement.",
  },
  {
    title: "Respectful collaboration",
    body: "Eternal Labs welcomes school students, college freshers, professionals, and independent researchers across every border. Harassment, plagiarism, fabricated results, or automated abuse of our contact and newsletter endpoints is prohibited.",
  },
  {
    title: "Intellectual property & open work",
    body: "Code, papers, and project artifacts released publicly under Eternal Labs carry their respective repository or publication licenses. Private product or venture agreements with Core Team contributors are documented transparently prior to joint deployment.",
  },
  {
    title: "Questions or notices",
    body: `If you notice a missing citation, attribution correction, or legal question, please write to ${contactEmail} and we will address it promptly.`,
  },
];

export default function TermsPage() {
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": absoluteUrl("/terms#webpage"),
    name: "Terms of Use & Attribution — Eternal Labs",
    description: "Terms of use, attribution standards, and scientific caveats.",
    url: absoluteUrl("/terms"),
    dateModified: SITE_LAST_UPDATED,
    inLanguage: "en-GB",
    isPartOf: { "@id": absoluteUrl("/#website") },
    publisher: { "@id": absoluteUrl("/#organization") },
  };
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms of Use", path: "/terms" },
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
        title="Terms of Use & Attribution"
        lede="Clear rules governing use of this website, honest scientific caveats, and how we credit contributors and open archives."
        aside={
          <p className="data">
            Last updated: <time dateTime={SITE_LAST_UPDATED}>{SITE_LAST_UPDATED}</time>
          </p>
        }
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]">
        <dl className="border-t border-twilight/70">
          {termsItems.map((item) => (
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
          <Link href="/privacy" className="link">
            Read Privacy Policy &rarr;
          </Link>
          <Link href="/about" className="link">
            About Eternal Labs &amp; Pradumna Singh &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
