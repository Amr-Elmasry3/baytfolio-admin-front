import { Eye } from "lucide-react";

import { TableCell, TableRow } from "@/shared/components/common";

import { ActionBadge } from "../atoms/logs-table/action-badge";
import { AdminCell } from "../atoms/logs-table/admin-cell";

import type { AuditLogEntry } from "../types/activity-log.types";

interface ActivityLogTableRowProps {
  log: AuditLogEntry;
  isSelected: boolean;
  onSelect: (log: AuditLogEntry) => void;
  onOpenDetails: (log: AuditLogEntry) => void;
}

export const ActivityLogTableRow = ({
  log,
  isSelected,
  onSelect,
  onOpenDetails,
}: ActivityLogTableRowProps) => {
  return (
    <TableRow
      onClick={() => onSelect(log)}
      className={`cursor-pointer ${isSelected ? "bg-background/70" : ""}`}
    >
      {/* Time */}
      <TableCell className="ps-4">
        <p dir="ltr" className="text-sm font-bold text-primary">
          {log.time}
        </p>
        <p className="mt-1 text-[11px] text-text-muted">{log.relativeTime}</p>
      </TableCell>

      {/* Admin */}
      <TableCell>
        <AdminCell admin={log.admin} />
      </TableCell>

      {/* Action */}
      <TableCell>
        <ActionBadge action={log.action} />
      </TableCell>

      {/* Module */}
      <TableCell>
        <span className="whitespace-nowrap rounded-md bg-background px-2.5 py-1.5 text-xs font-medium text-text-secondary">
          {log.module}
        </span>
      </TableCell>

      {/* Summary */}
      <TableCell className="min-w-56 whitespace-normal">
        <p className="text-sm font-semibold leading-5 text-primary">
          {log.summaryTitle}
        </p>
        <p className="mt-1 text-xs text-text-muted">
          {log.summaryRefLabel}{" "}
          <span dir="ltr" className="font-medium">
            {log.summaryRef}
          </span>
        </p>
      </TableCell>

      {/* Client & source */}
      <TableCell>
        <p dir="ltr" className="text-sm text-text-secondary">
          {log.ip} <span className="text-text-muted">({log.source})</span>
        </p>
      </TableCell>

      {/* Details */}
      <TableCell className="text-center">
        <button
          type="button"
          aria-label={`عرض تفاصيل السجل ${log.id}`}
          onClick={(event) => {
            event.stopPropagation();
            onOpenDetails(log);
          }}
          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md bg-primary text-primary-foreground transition hover:bg-primary/90"
        >
          <Eye className="size-4" />
        </button>
      </TableCell>
    </TableRow>
  );
};
