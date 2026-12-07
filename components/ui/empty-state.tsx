import type { ReactNode } from "react";

/**
 * Empty states are designed invitations, not apologies.
 */
export function EmptyState({
  children,
  action,
  compact = false,
  divider = "both",
}: {
  children: ReactNode;
  action?: ReactNode;
  compact?: boolean;
  /** Use "bottom" when a rule already sits directly above the statement. */
  divider?: "both" | "bottom";
}) {
  return (
    <div
      className={`${divider === "both" ? "border-y" : "border-b"} border-twilight/70 ${compact ? "py-8" : "py-10 sm:py-12"}`}
    >
      <p className="max-w-[54ch] font-display text-[clamp(1.3rem,2vw,1.6rem)] leading-[1.32] tracking-[-0.012em] text-starlight/90">
        {children}
      </p>
      {action ? <div className="mt-5 flex flex-wrap items-center gap-5">{action}</div> : null}
    </div>
  );
}
