import { mockUsersStats } from "../api/users.mock";
import { USER_STATS_CONFIG } from "../constants/user-stats";
import type { UsersStats } from "../types/user";

export function getUsersStats(stats?: UsersStats | null) {
  const source = stats === undefined ? mockUsersStats : stats;
  return USER_STATS_CONFIG.map((item) => {
    const value = source ? source[item.key] : null;
    const percentage =
      item.key === "activeUsers" && source && source.totalUsers > 0
        ? `${((source.activeUsers / source.totalUsers) * 100).toFixed(1)}%`
        : undefined;
    return { ...item, value: value ?? "—", percentage };
  });
}
