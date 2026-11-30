import {
  Clock3,
  Code2,
  Copy,
  FileText,
  Printer,
  RadioTower,
  ShieldCheck,
  X,
} from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/shared/components/ui";
import { toast } from "@/shared/lib/toast";

import { activityLogCopy } from "../constants/activity-log.constants";
import { DiffStateBox } from "../atoms/diff/diff-state-box";

import type { AuditLogEntry } from "../types/activity-log.types";

interface ActivityLogDetailsDialogProps {
  log: AuditLogEntry | null;
  onClose: () => void;
}

export const ActivityLogDetailsDialog = ({
  log,
  onClose,
}: ActivityLogDetailsDialogProps) => {
  return (
    <Dialog
      open={log !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="max-h-[90dvh] gap-0 overflow-y-auto border-border p-0 sm:max-w-[92%] lg:max-w-5xl"
      >
        {log && (
          <>
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/60 p-5 pb-4">
              <div className="flex items-start gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <FileText className="size-5" />
                </span>

                <div>
                  <DialogTitle className="text-base font-bold text-primary">
                    {activityLogCopy.dialogTitle}
                  </DialogTitle>

                  <p className="mt-1 text-xs leading-5 text-text-secondary">
                    {log.summaryTitle}{" "}
                    <span dir="ltr" className="font-semibold text-accent">
                      ({log.eventCode})
                    </span>{" "}
                    — {activityLogCopy.dialogSubtitleSuffix}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-white px-3 text-xs font-medium text-primary transition hover:bg-background"
                >
                  <Printer className="size-3.5" />
                  {activityLogCopy.printExport}
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(
                        JSON.stringify(
                          {
                            previousState: log.previousState,
                            newState: log.newState,
                          },
                          null,
                          2,
                        ),
                      );
                      toast.success(activityLogCopy.copiedToast);
                    } catch {
                      // Clipboard unavailable (permissions/insecure context).
                    }
                  }}
                  className="flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-white px-3 text-xs font-medium text-primary transition hover:bg-background"
                >
                  <Copy className="size-3.5" />
                  {activityLogCopy.copyJson}
                </button>

                <DialogClose asChild>
                  <button
                    type="button"
                    aria-label="إغلاق"
                    className="flex size-9 cursor-pointer items-center justify-center rounded-md text-text-secondary transition hover:bg-background"
                  >
                    <X className="size-4" />
                  </button>
                </DialogClose>
              </div>
            </div>

            {/* Meta strip */}
            <div className="grid grid-cols-1 gap-3 bg-background/60 px-5 py-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-[11px] text-text-muted">
                  {activityLogCopy.metaAdmin}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {log.admin.initials}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-primary">
                      {log.admin.name}
                    </p>
                    <p
                      dir="ltr"
                      className="text-start text-[11px] text-text-muted"
                    >
                      {log.admin.role}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-[11px] text-text-muted">
                  <RadioTower className="size-3.5" />
                  {activityLogCopy.metaIpSession}
                </p>
                <p
                  dir="ltr"
                  className="mt-1.5 text-start text-sm font-bold text-primary"
                >
                  {log.ip}
                </p>
                <p className="text-[11px] text-status-active-fg">
                  {log.location} • {log.sessionDetail}
                </p>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-[11px] text-text-muted">
                  <Clock3 className="size-3.5" />
                  {activityLogCopy.metaTimestamp}
                </p>
                <p
                  dir="ltr"
                  className="mt-1.5 text-start text-sm font-bold text-primary"
                >
                  {log.time}
                </p>
                <p className="text-[11px] text-text-muted">
                  {activityLogCopy.dialogDate}
                </p>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-[11px] text-text-muted">
                  <ShieldCheck className="size-3.5" />
                  {activityLogCopy.metaTarget}
                </p>
                <p
                  dir="ltr"
                  className="mt-1.5 text-start text-sm font-bold text-primary"
                >
                  {log.targetLabel}
                </p>
                <p className="text-[11px] text-text-muted">
                  {log.module} • <span dir="ltr">{log.summaryRef}</span>
                </p>
              </div>
            </div>

            {/* Diff viewer */}
            <div className="p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold text-primary">
                <Code2 className="size-4 text-text-secondary" />
                {activityLogCopy.diffViewerTitle}
              </h3>

              <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <DiffStateBox
                  title={activityLogCopy.previousState}
                  revision={log.previousRevision}
                  variant="previous"
                  state={log.previousState}
                  compareTo={log.newState}
                  showSigns
                />

                <DiffStateBox
                  title={activityLogCopy.newState}
                  revision={log.newRevision}
                  variant="new"
                  state={log.newState}
                  compareTo={log.previousState}
                  showSigns
                />
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
