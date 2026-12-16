import type { ReactNode } from "react";

export function PageHeader({
  title,
  lede,
  aside,
  children,
}: {
  title: string;
  lede?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="page-header relative overflow-hidden pt-[calc(var(--nav-h)+clamp(3.5rem,7vw,6rem))]">
      <div className="page-cosmos" aria-hidden="true">
        <span className="page-cosmos__ring page-cosmos__ring--outer" />
        <span className="page-cosmos__ring page-cosmos__ring--inner" />
        <span className="page-cosmos__dot page-cosmos__dot--a" />
        <span className="page-cosmos__dot page-cosmos__dot--b" />
        <span className="page-cosmos__dot page-cosmos__dot--c" />
      </div>
      <div className="container-page relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <h1 className="h-page max-w-[18ch]">{title}</h1>
            {lede ? <p className="lede mt-6 max-w-[56ch]">{lede}</p> : null}
          </div>
          {aside ? (
            <div className="max-w-[30ch] text-[0.9375rem] leading-relaxed text-dust lg:col-span-4 lg:justify-self-end">
              {aside}
            </div>
          ) : null}
        </div>
        {children}
        <hr className="rule mt-10" />
      </div>
    </header>
  );
}
