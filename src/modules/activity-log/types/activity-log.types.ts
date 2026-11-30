import type { LucideIcon } from "lucide-react";

export type AuditStateValue = string | number | boolean | string[];

export type AuditState = Record<string, AuditStateValue>;

export interface AuditAdmin {
  name: string;
  role: string;
  initials: string;
}

export interface AuditLogEntry {
  id: string;
  time: string;
  relativeTime: string;
  admin: AuditAdmin;
  action: string;
  eventCode: string;
  module: string;
  summaryTitle: string;
  summaryRefLabel: string;
  summaryRef: string;
  ip: string;
  source: string;
  location: string;
  sessionDetail: string;
  targetLabel: string;
  targetPath: string;
  signature: string;
  previousRevision: string;
  newRevision: string;
  previousState: AuditState;
  newState: AuditState;
  panelPreviousState: AuditState;
  panelNewState: AuditState;
  justification: string;
}

export interface ActivityLogStat {
  key: string;
  title: string;
  value: number;
  badge?: string;
  badgeClassName?: string;
  subtitle?: string;
  footerStart: string;
  footerEnd: string;
  footerEndClassName?: string;
  progress: number;
  progressClassName: string;
  icon: LucideIcon;
  iconClassName: string;
}

export interface ActivityLogFilters {
  search: string;
  module: string;
  action: string;
  admin: string;
}
