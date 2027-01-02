import type { LucideIcon } from "lucide-react";

export type UsersAndPermissionsTab = "users" | "permissions";

export type TeamUserRole =
  "super_admin" | "commercial_admin" | "operations" | "cms_admin" | "moderator";

export type TeamUserStatus = "active" | "suspended" | "inactive";

export type PermissionKey = string;

export type TeamUserPermissionKey =
  | "catalog.manage"
  | "showrooms.manage"
  | "operations.manage"
  | "users.manage"
  | "cms.edit"
  | "moderation.monitor"
  | "reports.view";

export interface PermissionDefinition {
  key: PermissionKey;
  label: string;
  description: string;
  superAdminOnly?: boolean;
}

export interface PermissionGroupDefinition {
  key: string;
  title: string;
  icon: LucideIcon;
  permissions: PermissionDefinition[];
}

export interface TeamUser {
  id: string;
  name: string;
  email: string;
  role: TeamUserRole;
  roleLabel: string;
  status: TeamUserStatus;
  statusLabel: string;
  permissions: TeamUserPermissionKey[];
  createdAt: string;
  lastLogin: string;
  avatarInitial: string;
}

export interface RoleSummary {
  role: TeamUserRole;
  label: string;
  description: string;
  members: number;
  badgeClass: string;
  iconClass: string;
}

export type UserFormMode = "create" | "update";

export type PermissionsByRole = Record<TeamUserRole, string[]>;
