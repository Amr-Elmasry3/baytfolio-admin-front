import type { AnalyticsData } from "../types/analytics.types";

export function getAnalyticsTables(data?: AnalyticsData) {
  return {
    activeShowrooms: (data?.topShowrooms ?? []).map((showroom) => ({
      ...showroom,
      id: String(showroom.id),
    })),
    // No expiring-contracts list is returned by the analytics endpoint.
    expiringContracts: [] as {
      id: string;
      name: string;
      expiry: string;
      remaining: string;
      status: string;
      statusColor: string;
      dateDescriptionColor: string;
    }[],
  };
}
