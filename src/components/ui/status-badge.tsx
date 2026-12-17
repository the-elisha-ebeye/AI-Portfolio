import type { ProjectStatus } from "@/content/projects";

const tones: Record<ProjectStatus["tone"], string> = {
  progress: "bg-pending",
  complete: "bg-ok",
  research: "bg-agent",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink-900/80 px-3 py-1 text-xs font-medium text-fg-muted">
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${tones[status.tone]}`}
      />
      <span className="sr-only">Status: </span>
      {status.label}
    </span>
  );
}
