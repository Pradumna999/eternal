import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { careersOpen } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Open roles at Eternal Labs. Early work on AI, space technology and science, done in the open with people who show their reasoning.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers — Eternal Labs",
    description: "Open roles on AI, space technology and science.",
    url: "/careers",
  },
};

export default function CareersPage() {
  return (
    <>
      <PageHeader
        title="Work on the hard part."
        lede="The lab is small and early. Every role here is hands-on, and the person in it decides much of what the role becomes."
        aside={
          <p>
            There is no application portal and no take-home task. A conversation comes first, and
            it starts with an introduction.
          </p>
        }
      />

      <section className="container-page py-[clamp(2.5rem,5vw,4rem)]" aria-labelledby="open-roles">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="open-roles" className="h-section">
              Open positions
            </h2>
            <p className="mt-4 max-w-[32ch] text-[0.9375rem] leading-[1.7] text-dust">
              Remote, asynchronous, and paid where the role is paid. Scope and compensation are
              discussed directly; nothing is fixed at this stage.
            </p>
          </div>

          <div className="lg:col-span-8">
            {careersOpen.length > 0 ? (
              <div>
                {careersOpen.map((role) => (
                  <article key={role.slug} id={role.slug} className="border-t border-twilight/70 py-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                      <h3 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.15] tracking-[-0.018em]">
                        {role.title}
                      </h3>
                      <p className="data text-dust">{role.area}</p>
                    </div>

                    <p className="data mt-3 flex flex-wrap gap-x-5 gap-y-1 text-dust">
                      <span>{role.location}</span>
                      <span>{role.commitment}</span>
                    </p>

                    <p className="mt-4 max-w-[60ch] text-[1rem] leading-[1.7] text-starlight/85">
                      {role.summary}
                    </p>

                    <div className="mt-6 grid gap-8 sm:grid-cols-2">
                      <div>
                        <h4 className="meta text-starlight/80">The work</h4>
                        <ul className="mt-3 flex flex-col gap-2.5">
                          {role.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="max-w-[44ch] text-[0.9375rem] leading-[1.65] text-dust"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="meta text-starlight/80">What we are looking for</h4>
                        <ul className="mt-3 flex flex-col gap-2.5">
                          {role.requirements.map((item) => (
                            <li
                              key={item}
                              className="max-w-[44ch] text-[0.9375rem] leading-[1.65] text-dust"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link href="/contact" className="link mt-6 inline-block text-[0.9375rem]">
                      Introduce yourself for this role
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <EmptyState
                action={
                  <Link href="/contact" className="link text-[0.9375rem]">
                    Introduce yourself anyway
                  </Link>
                }
              >
                There are no open positions right now. The lab still reads every introduction, and
                roles are added here when they are real.
              </EmptyState>
            )}
          </div>
        </div>
      </section>

      <section className="section border-t border-twilight/70 bg-deep/55" aria-labelledby="apply">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <h2 id="apply" className="h-section lg:col-span-4">
            How to apply
          </h2>
          <div className="space-y-5 lg:col-span-8">
            <p className="max-w-[58ch] text-[1rem] leading-[1.72] text-starlight/85">
              Use the contact form. Give your name, what you can do, a short introduction and one
              thing that is fun or unexpected about you. Name the role in the introduction so it
              reaches the right conversation.
            </p>
            <p className="max-w-[58ch] text-[0.9375rem] leading-[1.7] text-dust">
              There is no automated filter and no whiteboard interview. Expect a reply from a person,
              and expect to talk about work you have actually done.
            </p>
            <Link href="/contact" className="btn btn--primary mt-2 inline-flex">
              Start a conversation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
