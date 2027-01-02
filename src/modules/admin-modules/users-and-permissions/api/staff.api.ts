import { httpClient } from "@/shared/api/http-client";

import {
  roleKeyByName,
  roleNameByKey,
} from "../constants/users-and-permissions.constants";
import type {
  TeamUser,
  TeamUserRole,
  TeamUserStatus,
} from "../types/users-and-permissions.types";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec =>
  typeof v === "object" && v !== null ? (v as Rec) : {};
const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" ? v : 0);

const mapUser = (raw: unknown): TeamUser => {
  const item = rec(raw);
  const role = rec(item.role);
  const status = rec(item.status);
  const name = str(item.name) || "—";
  return {
    id: String(item.id ?? ""),
    name,
    email: str(item.email) || "—",
    role: roleKeyByName[str(role.name)] ?? "moderator",
    roleLabel: str(role.name) || "—",
    status: status.key === "active" ? "active" : "suspended",
    statusLabel: str(status.label) || "—",
    permissions: [],
    createdAt: str(item.createdAt) || "—",
    lastLogin: str(item.lastLoginAt) || "—",
    avatarInitial: name.trim().charAt(0) || "—",
  };
};

export interface StaffListResult {
  items: TeamUser[];
  total: number;
}

export const fetchStaff = async (query: {
  search: string;
  role: string;
  status: string;
  page: number;
}): Promise<StaffListResult> => {
  const params: Record<string, string | number> = {
    page: query.page,
    perPage: 10,
  };
  if (query.search.trim()) params.search = query.search.trim();
  if (query.role !== "all")
    params.role = roleNameByKey[query.role as TeamUserRole] ?? query.role;
  // Live-tested: 1=نشط, 3=معطل, 0=غير نشط (empty currently).
  if (query.status === "active") params.status = 1;
  if (query.status === "suspended") params.status = 3;
  if (query.status === "inactive") params.status = 0;
  const { data } = await httpClient.get("/v1/admin/staff", { params });
  const payload = rec(rec(data).data);
  return {
    items: Array.isArray(payload.items) ? payload.items.map(mapUser) : [],
    total: num(rec(payload.pagination).total),
  };
};

const staffTotal = async (status?: number) => {
  const { data } = await httpClient.get("/v1/admin/staff", {
    params: { page: 1, perPage: 1, ...(status ? { status } : {}) },
  });
  return num(rec(rec(rec(data).data).pagination).total);
};

export const fetchStaffStats = async () => {
  const [total, active, suspended] = await Promise.all([
    staffTotal(),
    staffTotal(1),
    staffTotal(3),
  ]);
  return { total, active, suspended };
};

export interface StaffFormPayload {
  name: string;
  email: string;
  role: TeamUserRole;
  status: TeamUserStatus;
  password?: string;
}

const staffBody = (v: StaffFormPayload) => ({
  name: v.name,
  email: v.email,
  role: roleNameByKey[v.role],
  userActive: v.status === "active" ? 1 : 3,
  ...(v.password ? { password: v.password } : {}),
});

export const createStaff = async (v: StaffFormPayload) => {
  await httpClient.post("/v1/admin/staff", staffBody(v));
};

export const updateStaff = async (id: string, v: StaffFormPayload) => {
  await httpClient.put(`/v1/admin/staff/${id}`, staffBody(v));
};

export const toggleStaffStatus = async (user: TeamUser) => {
  await updateStaff(user.id, {
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status === "active" ? "suspended" : "active",
  });
};
