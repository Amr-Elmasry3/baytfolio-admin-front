import { httpClient } from "@/shared/api/http-client";

import type { User, UsersStats } from "../types/user";
import { mapUser, record } from "../utils/users-mapper";

export type UsersListResult = {
  items: User[];
  total: number;
  lastPage: number;
  stats: UsersStats | null;
};

const num = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : 0;

export const fetchUsers = async (query: {
  search: string;
  status: string;
  loginMethod: string;
  page: number;
  pageSize: number;
}): Promise<UsersListResult> => {
  const params: Record<string, string | number> = {
    page: query.page,
    perPage: query.pageSize,
  };
  if (query.search.trim()) params.search = query.search.trim();
  // Live-tested 2027-01-02: status 1=نشط, 3=محظور filter correctly.
  // pending_deletion/deleted have no documented values: UI-only.
  if (query.status === "active") params.status = 1;
  if (query.status === "suspended") params.status = 3;
  // Live-tested: authMethod google/phone_password filter correctly;
  // apple is ignored, so it stays UI-only.
  if (query.loginMethod === "google" || query.loginMethod === "phone_password")
    params.authMethod = query.loginMethod;

  const { data } = await httpClient.get("/v1/admin/users", { params });
  const payload = record(record(data).data);
  const pagination = record(payload.pagination);
  const kpis = record(payload.kpis);

  return {
    items: Array.isArray(payload.items) ? payload.items.map(mapUser) : [],
    total: num(pagination.total),
    lastPage: Math.max(num(pagination.lastPage), 1),
    stats: payload.kpis
      ? {
          totalUsers: num(kpis.total),
          activeUsers: num(kpis.active),
          suspendedUsers: num(kpis.blocked),
          // No deletion-request counter is returned.
          pendingDeletionUsers: null,
        }
      : null,
  };
};

export const fetchUserDetails = async (userId: string): Promise<User> => {
  const { data } = await httpClient.get(`/v1/admin/users/${userId}`);
  return mapUser(record(data).data);
};

export const blockUser = async (userId: string): Promise<void> => {
  // Documented BLOCKED value, live-tested and restored 2027-01-02.
  await httpClient.patch(`/v1/admin/users/${userId}/status`, { status: 3 });
};
