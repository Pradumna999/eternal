import { statusLabels, type ProjectStatus } from "@/lib/content/status";

export function StatusMarker({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.8125rem] leading-none text-dust">
      <span aria-hidden="true" className="block h-[5px] w-[5px] shrink-0 bg-foil" />
      {statusLabels[status]}
    </span>
  );
}

export function DraftMarker() {
  return (
    <span className="data border border-foil/35 px-1.5 py-0.5 text-[0.6875rem] leading-none text-foil/90">
      draft
    </span>
  );
}
