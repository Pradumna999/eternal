"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ProjectDemo } from "@/components/projects/interactive/project-demo";
import type { ProjectVisualKind } from "@/lib/content/schema";

export type DemoItem = {
  slug: string;
  title: string;
  summary: string;
  kind: ProjectVisualKind;
  status: string;
  href: string;
};

export function ResearchDemos({ demos }: { demos: DemoItem[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const demo = demos[active] ?? demos[0];
  const count = demos.length;

  if (!demo) return null;

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    let next = active;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (active + 1) % count;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (active - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;

    event.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  }

  return (
    <section
      id="research-demos"
      className="section border-t border-twilight/70"
      aria-labelledby="demos-title"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="data text-foil/95 uppercase">Visual Research Demonstrations</p>
            <h2 id="demos-title" className="h-section mt-3 max-w-[18ch]">
              See the problem before the claim.
            </h2>
          </div>
          <p className="max-w-[52ch] text-[0.9375rem] leading-[1.7] text-dust lg:col-span-5">
            Each view explains a research method or intended workflow. Choose a project to load its
            interactive figure. Illustrative scenes are labelled; measured values are reported only
            where the study actually measured them.
          </p>
        </div>

        <div
          className="demo-tabs mt-10"
          role="tablist"
          aria-label="Research demonstrations"
          onKeyDown={onKeyDown}
        >
          {demos.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.slug}
                ref={(node) => {
                  tabsRef.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                className="demo-tab"
                data-active={selected}
                onClick={() => setActive(index)}
              >
                <span className="data">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          className="mt-8"
        >
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <div>
              <p className="data text-dust">{demo.status}</p>
              <h3 className="mt-2 font-display text-[clamp(1.6rem,2.8vw,2.2rem)] leading-[1.08] tracking-[-0.02em]">
                {demo.title}
              </h3>
              <p className="mt-2 max-w-[56ch] text-[0.9375rem] leading-[1.7] text-dust">
                {demo.summary}
              </p>
            </div>
            <Link href={demo.href} className="link text-[0.9375rem]">
              Explore Project &rarr;
            </Link>
          </div>
          <ProjectDemo key={demo.kind} kind={demo.kind} autoLoad />
        </div>
      </div>
    </section>
  );
}
