import { FileSearch, NotebookText } from "lucide-react";

import { activityLogCopy } from "../constants/activity-log.constants";
import { DiffStateBox } from "../atoms/diff/diff-state-box";

import type { AuditLogEntry } from "../types/activity-log.types";

interface ActivityLogDiffPanelProps {
  log: AuditLogEntry;
}

export const ActivityLogDiffPanel = ({ log }: ActivityLogDiffPanelProps) => {
  return (
    <aside className="h-fit rounded-xl border border-border bg-white p-4 shadow-sm xl:sticky xl:top-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-primary">
          <span className="flex size-9 items-center justify-center rounded-md border border-border bg-background">
            <FileSearch className="size-4.5 text-text-secondary" />
          </span>
          {activityLogCopy.diffPanelTitle}
        </h2>

        <span
          dir="ltr"
          className="rounded-sm bg-background px-1.5 py-0.5 text-[11px] font-medium text-text-muted"
        >
          ID: #{log.id}
        </span>
      </div>

      {/* Meta */}
      <dl className="mt-4 space-y-2.5 rounded-lg bg-background/70 p-3 text-xs leading-5">
        <div className="flex items-start justify-between gap-2">
          <dt className="shrink-0 text-text-muted">
            {activityLogCopy.executor}:
          </dt>
          <dd className="font-semibold text-primary">
            {log.admin.name}{" "}
            <span dir="ltr" className="font-medium text-text-secondary">
              ({log.admin.role})
            </span>
          </dd>
        </div>

        <div className="flex items-start justify-between gap-2">
          <dt className="shrink-0 text-text-muted">{activityLogCopy.event}:</dt>
          <dd
            dir="ltr"
            className="font-mono text-[11px] font-semibold text-accent"
          >
            {log.eventCode}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-2">
          <dt className="shrink-0 text-text-muted">
            {activityLogCopy.target}:
          </dt>
          <dd dir="ltr" className="text-end font-medium text-primary">
            {log.targetPath}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-2">
          <dt className="shrink-0 text-text-muted">
            {activityLogCopy.signature}:
          </dt>
          <dd dir="ltr" className="font-mono text-[11px] text-text-secondary">
            {log.signature}
          </dd>
        </div>
      </dl>

      {/* States comparison */}
      <p className="mt-4 text-xs font-semibold text-text-secondary">
        {activityLogCopy.statesComparison}
      </p>

      <div className="mt-2 space-y-3">
        <DiffStateBox
          title={activityLogCopy.previousState}
          revision={log.previousRevision}
          variant="previous"
          state={log.panelPreviousState}
          compareTo={log.panelNewState}
        />

        <DiffStateBox
          title={activityLogCopy.newState}
          revision={log.newRevision}
          variant="new"
          state={log.panelNewState}
          compareTo={log.panelPreviousState}
        />
      </div>

      {/* Justification */}
      <div className="mt-4 rounded-lg bg-background/70 p-3">
        <p className="flex items-center gap-1.5 text-xs font-bold text-primary">
          <NotebookText className="size-4 text-accent" />
          {activityLogCopy.justificationTitle}
        </p>

        <p className="mt-2 text-xs leading-6 text-text-secondary">
          «{log.justification}»
        </p>
      </div>
    </aside>
  );
};
