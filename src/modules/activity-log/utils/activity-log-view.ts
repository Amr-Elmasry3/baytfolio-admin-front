import { ALL_FILTER_VALUE } from "../constants/activity-log.constants";

import type {
  ActivityLogFilters,
  AuditLogEntry,
} from "../types/activity-log.types";

export interface FilterOption {
  value: string;
  label: string;
}

function uniqueValues(values: string[]): string[] {
  return [...new Set(values)];
}

export function getModuleOptions(logs: AuditLogEntry[]): FilterOption[] {
  return uniqueValues(logs.map((log) => log.module)).map((module) => ({
    value: module,
    label: module,
  }));
}

export function getActionOptions(logs: AuditLogEntry[]): FilterOption[] {
  return uniqueValues(logs.map((log) => log.action)).map((action) => ({
    value: action,
    label: action,
  }));
}

export function getAdminOptions(logs: AuditLogEntry[]): FilterOption[] {
  return uniqueValues(logs.map((log) => log.admin.name)).map((name) => ({
    value: name,
    label: name,
  }));
}

export function filterActivityLogs(
  logs: AuditLogEntry[],
  filters: ActivityLogFilters,
): AuditLogEntry[] {
  const searchValue = filters.search.trim().toLowerCase();

  return logs.filter((log) => {
    const matchesSearch =
      !searchValue ||
      log.id.toLowerCase().includes(searchValue) ||
      log.admin.name.toLowerCase().includes(searchValue) ||
      log.admin.role.toLowerCase().includes(searchValue) ||
      log.summaryTitle.toLowerCase().includes(searchValue) ||
      log.summaryRef.toLowerCase().includes(searchValue) ||
      log.targetLabel.toLowerCase().includes(searchValue) ||
      log.targetPath.toLowerCase().includes(searchValue) ||
      log.ip.toLowerCase().includes(searchValue) ||
      log.eventCode.toLowerCase().includes(searchValue);

    const matchesModule =
      filters.module === ALL_FILTER_VALUE || log.module === filters.module;
    const matchesAction =
      filters.action === ALL_FILTER_VALUE || log.action === filters.action;
    const matchesAdmin =
      filters.admin === ALL_FILTER_VALUE || log.admin.name === filters.admin;

    return matchesSearch && matchesModule && matchesAction && matchesAdmin;
  });
}
