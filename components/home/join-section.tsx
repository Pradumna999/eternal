import Link from "next/link";
import { ContactForm } from "@/components/forms/contact-form";
import { site } from "@/content/site";
import { contactEmail } from "@/lib/site";

export function JoinSection() {
  return (
    <section
      className="section border-t border-twilight/70 bg-deep/55"
      aria-labelledby="join-title"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 id="join-title" className="h-section max-w-[13ch]">
              {site.joinHeading}
            </h2>
            <p className="mt-5 max-w-[40ch] text-[0.9375rem] leading-[1.7] text-dust">
              {site.joinBody}
            </p>
            <p className="meta mt-8 max-w-[38ch]">
              {contactEmail ? (
                <>
                  Or write directly:{" "}
                  <a href={`mailto:${contactEmail}`} className="link">
                    {contactEmail}
                  </a>
                </>
              ) : (
                <>
                  The public email address is being set up. The form reaches the same inbox, or{" "}
                  <Link href="/contact" className="link">
                    see the contact page
                  </Link>
                  .
                </>
              )}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm defaultInterest="join" />
          </div>
        </div>
      </div>
    </section>
  );
}
