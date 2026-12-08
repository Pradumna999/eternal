import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHeader } from "@/components/site/page-header";
import { communityUrl, contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Introduce yourself to Eternal Labs: your name, your skills, a short introduction, and one thing that is fun or unexpected about you.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Eternal Labs",
    description: "Tell us who you are and what you can do.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Introduce yourself."
        lede="Tell us who you are, what you can do, and one thing that is fun or unexpected about you. Every introduction reaches a person."
        aside={
          <p>
            For a specific role, name it in the introduction. For a paper or dataset, send the link.
            Do not send anything confidential.
          </p>
        }
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <ContactForm submitLabel="Send introduction" />
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="contact-details">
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
                  A person reads it. If there is a fit, you get a reply from that person.
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
