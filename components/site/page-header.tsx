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
    <header className="pt-[calc(var(--nav-h)+clamp(3.5rem,7vw,6rem))]">
      <div className="container-page">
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
