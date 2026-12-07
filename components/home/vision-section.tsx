import { site } from "@/content/site";

export function VisionSection() {
  return (
    <section id="vision" className="relative min-h-[150svh]" aria-labelledby="vision-title">
      <div className="sticky top-0 flex h-svh items-center">
        <div className="container-page w-full">
          <hr className="rule" />
          <p className="meta mt-5 max-w-[56ch]">{site.statusLine}</p>
          <div className="mt-14 sm:mt-20">
            <h2
              id="vision-title"
              className="h-display max-w-[16ch] text-[clamp(2.35rem,5.4vw,4.4rem)]"
            >
              {site.visionHeading}
            </h2>
            <p className="lede mt-7 max-w-[58ch] sm:mt-9">{site.visionBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
