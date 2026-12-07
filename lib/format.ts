const monthYear = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const dayMonth = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const timeAndDay = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
  timeZoneName: "short",
});

function asDate(iso: string): Date {
  return new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso);
}

/** "12 October 2026" — for prose and updates. */
export function formatDate(iso: string): string {
  return monthYear.format(asDate(iso));
}

/** "12 Oct 2026" — where space is tight. */
export function formatDateShort(iso: string): string {
  return dayMonth.format(asDate(iso));
}

/** "12 October 2026, 17:00 UTC" — for events with a time. */
export function formatDateTime(iso: string): string {
  return timeAndDay.format(asDate(iso));
}

/** ISO date, unchanged, for fact tables set in mono. */
export function isoDate(iso: string): string {
  return iso.slice(0, 10);
}

export function sortByDateDesc<T extends { date: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => asDate(b.date).getTime() - asDate(a.date).getTime());
}
