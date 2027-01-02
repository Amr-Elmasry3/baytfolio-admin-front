import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";

import { fetchActivityLogs } from "../api/activity-log.api";
import { activityLogPageSize } from "../constants/activity-log.constants";
import { exportActivityLogsCsv } from "../utils/activity-log-export";
import { activityLogParams } from "../utils/activity-log-params";

import type { AuditLogEntry } from "../types/activity-log.types";

export const useActivityLog = () => {
  const [{ page, search, module, action, admin, date }, setParams] =
    useQueryStates(activityLogParams);
  const [selectedLogId, setSelectedLogId] = useState("");
  const [dialogLog, setDialogLog] = useState<AuditLogEntry | null>(null);

  const query = useQuery({
    queryKey: ["admin-activity-log", search, module, action, admin, date, page],
    queryFn: () =>
      fetchActivityLogs({ search, module, action, admin, date, page }),
  });
  const logs = query.data?.items ?? [];
  const totalItems = query.data?.total ?? 0;
  const selectedLog =
    logs.find((log) => log.id === selectedLogId) ?? logs[0] ?? null;

  const resetFilters = () => {
    void setParams({
      search: "",
      module: "all",
      action: "all",
      admin: "all",
      date: "",
      page: 1,
    });
    setSelectedLogId("");
  };

  return {
    search,
    module,
    action,
    admin,
    date,
    kpis: query.data?.kpis ?? null,
    moduleOptions: query.data?.moduleOptions ?? [],
    actionOptions: query.data?.actionOptions ?? [],
    adminOptions: query.data?.adminOptions ?? [],
    currentPage: page,
    totalPages: Math.ceil(totalItems / activityLogPageSize),
    totalItems,
    pageSize: activityLogPageSize,
    paginatedLogs: logs,
    selectedLog,
    dialogLog,
    onSearchChange: (value: string) =>
      void setParams({ search: value, page: 1 }),
    onModuleChange: (value: string) =>
      void setParams({ module: value, page: 1 }),
    onActionChange: (value: string) =>
      void setParams({ action: value, page: 1 }),
    onAdminChange: (value: string) => void setParams({ admin: value, page: 1 }),
    onDateChange: (value: string) => void setParams({ date: value, page: 1 }),
    onPageChange: (nextPage: number) => void setParams({ page: nextPage }),
    onResetFilters: resetFilters,
    onRefresh: () => void query.refetch(),
    onExportCsv: () => exportActivityLogsCsv(logs),
    onSelectLog: (log: AuditLogEntry) => setSelectedLogId(log.id),
    onOpenLogDetails: (log: AuditLogEntry) => {
      setSelectedLogId(log.id);
      setDialogLog(log);
    },
    onCloseLogDetails: () => setDialogLog(null),
  };
};
