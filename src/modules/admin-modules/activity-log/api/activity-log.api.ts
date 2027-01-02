import { httpClient } from "@/shared/api/http-client";

import type { AuditLogEntry, AuditState } from "../types/activity-log.types";
import type { FilterOption } from "../utils/activity-log-view";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Rec) : {};
const text = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) ? v : null;
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const state = (v: unknown): AuditState => rec(v) as AuditState;

const mapEntry = (raw: unknown): AuditLogEntry => {
  const item = rec(raw);
  const actor = rec(item.actor);
  const name = text(actor.name) || "—";
  const oldState = state(item.oldValues);
  const newState = state(item.newValues);
  return {
    id: text(item.logCode) || String(item.id ?? "—"),
    time: text(item.createdAtFormatted) || "—",
    date: text(item.createdDateFormatted) || "—",
    relativeTime: text(item.relativeTime) || "—",
    admin: {
      name,
      role: text(actor.role) || "—",
      initials: name.trim().slice(0, 2) || "—",
    },
    action: text(item.actionLabel) || "—",
    eventCode: text(item.action) || "—",
    module: text(item.moduleLabel) || "—",
    summaryTitle: text(item.description) || "—",
    summaryRefLabel: "Ref:",
    summaryRef: text(item.targetRef) || "—",
    ip: text(item.ipAddress) || "—",
    source: text(item.clientPlatform) || "—",
    location: "—",
    sessionDetail: text(item.userAgent) || "—",
    targetLabel: text(item.targetRef) || "—",
    targetPath: text(item.moduleLabel) || "—",
    signature: text(item.signatureHash) || "—",
    previousRevision: "—",
    newRevision: "—",
    previousState: oldState,
    newState,
    panelPreviousState: oldState,
    panelNewState: newState,
    justification: text(item.note) || "—",
  };
};

export interface ActivityLogKpis {
  today: number | null;
  sensitiveCount: number | null;
  uniqueAdmins: number | null;
  totalAdmins: number | null;
  rejectedAttempts: number | null;
}

export interface ActivityLogResult {
  items: AuditLogEntry[];
  total: number;
  kpis: ActivityLogKpis;
  moduleOptions: FilterOption[];
  actionOptions: FilterOption[];
  adminOptions: FilterOption[];
}

const options = (raw: unknown, valueKey: string): FilterOption[] =>
  list(raw)
    .map((entry) => {
      const item = rec(entry);
      return {
        value: String(item[valueKey] ?? ""),
        label: text(item.label) || text(item.name) || "—",
      };
    })
    .filter((option) => option.value !== "");

export const fetchActivityLogs = async (query: {
  search: string;
  module: string;
  action: string;
  admin: string;
  date: string;
  page: number;
}): Promise<ActivityLogResult> => {
  const params: Record<string, string | number> = {
    page: query.page,
    perPage: 10,
  };
  if (query.search.trim()) params.search = query.search.trim();
  if (query.module !== "all") params.module = query.module;
  if (query.action !== "all") params.action = query.action;
  if (query.admin !== "all") params.userId = query.admin;
  if (query.date) params.date = query.date;
  const { data } = await httpClient.get("/v1/admin/audit-logs", { params });
  const payload = rec(rec(data).data);
  const kpis = rec(payload.kpis);
  const filters = rec(payload.filters);
  return {
    items: list(payload.items).map(mapEntry),
    total: num(rec(payload.pagination).total) ?? 0,
    kpis: {
      today: num(kpis.today),
      sensitiveCount: num(kpis.sensitiveCount),
      uniqueAdmins: num(kpis.uniqueAdmins),
      totalAdmins: num(kpis.totalAdmins),
      rejectedAttempts: num(kpis.rejectedAttempts),
    },
    moduleOptions: options(filters.modules, "key"),
    actionOptions: options(filters.actionOptions, "key"),
    adminOptions: options(filters.admins, "id"),
  };
};
