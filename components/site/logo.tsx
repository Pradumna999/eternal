import Link from "next/link";

/**
 * The one place the mark lives.
 *
 * The wordmark is set in the display face. `logo__mark` is an empty slot,
 * sized and positioned for a future mark; when the mark is designed it goes
 * inside that span and nowhere else.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-baseline gap-2.5 ${className}`}
      aria-label="Eternal Labs, back to the home page"
    >
      <span
        aria-hidden="true"
        className="logo__mark hidden h-[0.95em] w-px shrink-0 bg-starlight/30 transition-colors duration-200 group-hover:bg-foil/70 sm:block"
      />
      <span className="font-display text-[1.2rem] leading-none tracking-[-0.02em] text-starlight">
        Eternal Labs
      </span>
    </Link>
  );
}
