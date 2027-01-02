import { httpClient } from "@/shared/api/http-client";

import {
  roleKeyByName,
  roleNameByKey,
  teamUserRoleBadgeClasses,
} from "../constants/users-and-permissions.constants";
import { permissionGroupIcons } from "../constants/permissions-panel.constants";
import type {
  PermissionGroupDefinition,
  RoleSummary,
  TeamUserRole,
} from "../types/users-and-permissions.types";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec =>
  typeof v === "object" && v !== null ? (v as Rec) : {};
const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" ? v : 0);

export const fetchRoles = async (): Promise<RoleSummary[]> => {
  const { data } = await httpClient.get("/v1/admin/staff/roles");
  const items = Array.isArray(rec(data).data)
    ? (rec(data).data as unknown[])
    : [];
  return items.map((raw) => {
    const item = rec(raw);
    const role = roleKeyByName[str(item.name)] ?? "moderator";
    return {
      role,
      label: str(item.name) || "—",
      description: str(item.description) || "—",
      members: num(item.membersCount),
      badgeClass: teamUserRoleBadgeClasses[role],
      iconClass: teamUserRoleBadgeClasses[role],
    };
  });
};

export interface RolePermissionsResult {
  groups: PermissionGroupDefinition[];
  granted: string[];
}

export const fetchRolePermissions = async (
  role: TeamUserRole,
): Promise<RolePermissionsResult> => {
  const { data } = await httpClient.get(
    `/v1/admin/roles/${encodeURIComponent(roleNameByKey[role])}/permissions`,
  );
  const modules = rec(rec(data).data).modules;
  const groups: PermissionGroupDefinition[] = [];
  const granted: string[] = [];
  (Array.isArray(modules) ? modules : []).forEach((raw, index) => {
    const mod = rec(raw);
    const permissions = (
      Array.isArray(mod.permissions) ? mod.permissions : []
    ).map((pRaw) => {
      const p = rec(pRaw);
      if (p.granted) granted.push(str(p.key));
      return {
        key: str(p.key),
        label: str(p.title) || "—",
        description: str(p.description) || "—",
        superAdminOnly: str(p.key) === "manage admin users",
      };
    });
    groups.push({
      key: String(mod.id ?? index),
      title: str(mod.title) || "—",
      icon: permissionGroupIcons[index] ?? permissionGroupIcons[0],
      permissions,
    });
  });
  return { groups, granted };
};

export const updateRolePermissions = async (
  role: TeamUserRole,
  permissions: string[],
) => {
  await httpClient.put(
    `/v1/admin/roles/${encodeURIComponent(roleNameByKey[role])}/permissions`,
    { permissions },
  );
};
