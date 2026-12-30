import type { AdminDashboardData } from "../types/dashboard-data.types";
import { mapContentGrowth, mapStatusBlock } from "./dashboard-mapper-analytics";
import { unwrapDashboard } from "./dashboard-mapper-helpers";
import { mapExpiringContracts } from "./dashboard-mapper-contracts";
import { mapRecentActivities, mapTopShowrooms } from "./dashboard-mapper-lists";
import { mapCommercial } from "./dashboard-mapper-commercial";
import { mapMetrics } from "./dashboard-mapper-metrics";
import { mapNeedsAttention } from "./dashboard-mapper-needs";
import { mapPriorityItems } from "./dashboard-mapper-priority";

export const mapAdminDashboard = (payload: unknown): AdminDashboardData => {
  const root = unwrapDashboard(payload) ?? {};
  return {
    metrics: mapMetrics(root),
    contentGrowth: mapContentGrowth(root),
    showroomStatus: mapStatusBlock(
      root,
      [
        "showroom_status",
        "showroomStatus",
        "showrooms_status",
        "showrooms_distribution",
      ],
      "showroom",
    ),
    contractStatus:
      mapStatusBlock(
        root,
        [
          "contract_status",
          "contractStatus",
          "contracts_status",
          "contracts_distribution",
        ],
        "contract",
      ) ?? mapCommercial(root),
    needsAttention: mapNeedsAttention(root),
    priorityItems: mapPriorityItems(root),
    topShowrooms: mapTopShowrooms(root),
    recentActivities: mapRecentActivities(root),
    expiringContracts: mapExpiringContracts(root),
  };
};
