import { statusLabels, type ProjectStatus } from "@/lib/content/status";

export function StatusMarker({ status }: { status: ProjectStatus }) {
  return (
    <span className="status-marker" data-status={status}>
      <span aria-hidden="true" className="status-marker__dot" />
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
