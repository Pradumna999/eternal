import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHeader } from "@/components/site/page-header";
import { communityUrl, contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Apply",
  description:
    "Apply or introduce yourself to Eternal Labs — share your background, domains (Space, Science & Materials, AI), skills, hobbies, and optional PDF/DOCX resume directly with our team.",
  keywords: [
    "Apply to Eternal Labs",
    "Contact Eternal Labs",
    "space technology startup application",
    "AI research application",
    "STEM student collaboration",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Apply — Eternal Labs",
    description: "Take your seat in Eternal Labs. One click sends everything directly to our team.",
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Apply — Eternal Labs",
    description: "Introduce yourself and apply to co-build Space, Science, and AI at Eternal Labs.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Come build something eternal."
        lede="Tell us who you are, what you love building or exploring, and one unexpected spark about yourself. Every single note is read by a real person."
        aside={
          <p>
            Applying for a role or wanting to co-build a project? Name it in your introduction, or
            share links to anything you have created.
          </p>
        }
      />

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
