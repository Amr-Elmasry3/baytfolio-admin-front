import { ScrollText } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";

import { activityLogCopy } from "../constants/activity-log.constants";
import { activityLogTotalCount } from "../data/activity-log.data";

import { ActivityLogPagination } from "./activity-log-pagination";
import { ActivityLogTableRow } from "./activity-log-table-row";

import type { AuditLogEntry } from "../types/activity-log.types";

interface ActivityLogTableProps {
  logs: AuditLogEntry[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  selectedLogId: string;
  onPageChange: (page: number) => void;
  onSelectLog: (log: AuditLogEntry) => void;
  onOpenLogDetails: (log: AuditLogEntry) => void;
}

export const ActivityLogTable = ({
  logs,
  totalItems,
  currentPage,
  totalPages,
  pageSize,
  selectedLogId,
  onPageChange,
  onSelectLog,
  onOpenLogDetails,
}: ActivityLogTableProps) => {
  const from = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const to = Math.min(currentPage * pageSize, totalItems);

  return (
    <section className="min-w-0">
      <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
        {/* Card header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-primary">
            <ScrollText className="size-5 text-text-secondary" />
            {activityLogCopy.tableTitle}
          </h2>

          <span dir="ltr" className="text-xs text-text-muted">
            Showing: {from}–{to} of {activityLogTotalCount} logs
          </span>
        </div>

        <div className="[&>div]:rounded-none [&>div]:border-0">
          <Table className="min-w-225">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="ps-4">الوقت والتاريخ</TableHead>
                <TableHead>المشرف المسؤول</TableHead>
                <TableHead>الإجراء والحالة</TableHead>
                <TableHead>الموديول</TableHead>
                <TableHead>ملخص العملية والكيان</TableHead>
                <TableHead>العميل والمصدر (IP)</TableHead>
                <TableHead className="text-center">التفاصيل</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {logs.length > 0 ? (
                logs.map((log) => (
                  <ActivityLogTableRow
                    key={log.id}
                    log={log}
                    isSelected={log.id === selectedLogId}
                    onSelect={onSelectLog}
                    onOpenDetails={onOpenLogDetails}
                  />
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="py-10 text-center text-sm">
                    {activityLogCopy.emptyState}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <ActivityLogPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={onPageChange}
        />
      </div>
    </section>
  );
};
