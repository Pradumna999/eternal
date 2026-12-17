import { faqJsonLd, type FaqItem } from "@/lib/seo";

export function FaqSection({
  id = "faq",
  eyebrow = "Frequently Asked Questions",
  heading = "Clear answers at a glance.",
  intro,
  items,
  surface = "plain",
}: {
  id?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
  items: readonly FaqItem[];
  surface?: "plain" | "deep";
}) {
  return (
    <section
      className={`section border-t border-twilight/70 ${surface === "deep" ? "bg-deep/55" : ""}`}
      aria-labelledby={id}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(items)) }}
      />
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="data text-foil/95 uppercase">{eyebrow}</p>
          <h2 id={id} className="h-section mt-3 max-w-[14ch]">
            {heading}
          </h2>
          {intro ? (
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-dust">{intro}</p>
          ) : null}
        </div>

        <dl className="border-t border-twilight/70 lg:col-span-8">
          {items.map((item) => (
            <div key={item.question} className="border-b border-twilight/60 py-6">
              <dt className="h-sub text-starlight">{item.question}</dt>
              <dd className="mt-2.5 max-w-[64ch] text-[0.9375rem] leading-[1.72] text-dust">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
