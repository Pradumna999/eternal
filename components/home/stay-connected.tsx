import Link from "next/link";
import { communityUrl } from "@/lib/site";

export function StayConnected() {
  return (
    <section
      id="stay-connected"
      className="section--tight border-t border-twilight/70 bg-deep/55"
      aria-labelledby="connected-title"
    >
      <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="data text-foil/95 uppercase">Community</p>
          <h2 id="connected-title" className="h-section mt-3 max-w-[16ch]">
            Stay Connected with Eternal Labs
          </h2>
          <p className="mt-5 max-w-[54ch] text-[0.9375rem] leading-[1.7] text-dust">
            Follow project updates, meet collaborators, participate in discussions and stay
            informed about new research and opportunities.
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
          <div className="flex flex-wrap gap-3">
            {communityUrl ? (
              <a
                href={communityUrl}
                className="btn btn--quiet"
                target="_blank"
                rel="noreferrer noopener"
              >
                Join Our Discord Community
              </a>
            ) : (
              <Link href="/community" className="btn btn--quiet">
                Join Our Discord Community
              </Link>
            )}
            <Link href="/contact" className="btn btn--primary">
              Apply Now
            </Link>
          </div>
          <p className="meta max-w-[34ch] lg:text-right">
            Discord is for announcements, research discussions and community events. Applications
            are reviewed through the contact page, not Discord.
          </p>
        </div>
      </div>
    </section>
  );
}
