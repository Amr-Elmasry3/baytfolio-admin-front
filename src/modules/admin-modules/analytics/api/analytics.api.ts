import { httpClient } from "@/shared/api/http-client";

import type { AnalyticsPeriod } from "../constants/analytics-overview";
import type { AnalyticsData } from "../types/analytics.types";

// Live-verified 2027-01-02: this_month, last_3_months, this_year and
// custom with startDate/endDate all return data.
const API_PERIODS: Record<AnalyticsPeriod, string> = {
  month: "this_month",
  "3months": "last_3_months",
  year: "this_year",
  custom: "custom",
};

const num = (value: unknown): number | null =>
  typeof value === "number" ? value : null;

export const fetchAnalytics = async (query: {
  period: AnalyticsPeriod;
  startDate: string;
  endDate: string;
}): Promise<AnalyticsData> => {
  const params: Record<string, string> = {
    period: API_PERIODS[query.period],
  };
  if (query.period === "custom" && query.startDate && query.endDate) {
    params.startDate = query.startDate;
    params.endDate = query.endDate;
  }
  const { data } = await httpClient.get("/v1/admin/analytics", { params });
  const d = data?.data ?? {};
  const totals = d.platformTotals ?? {};
  const revenue = d.revenueBreakdown ?? {};
  return {
    clients: num(totals.clientsCount),
    showrooms: num(totals.activeShowroomsCount),
    rooms: num(totals.publishedRoomsCount),
    packages: num(totals.publishedPackagesCount),
    reviews: num(d.reviewsAnalytics?.approved),
    promotionsValue: num(revenue.promotionsValue),
    contractsValue: num(revenue.contractsValue),
    verificationsValue: num(revenue.verificationsValue),
    topShowrooms: Array.isArray(d.topShowrooms)
      ? d.topShowrooms.slice(0, 5).map((item: Record<string, unknown>) => ({
          id: Number(item.id),
          name: String(item.name ?? "—"),
          rooms: Number(item.publishedRoomsCount ?? 0),
          packages: Number(item.publishedPackagesCount ?? 0),
          total:
            Number(item.publishedRoomsCount ?? 0) +
            Number(item.publishedPackagesCount ?? 0),
        }))
      : [],
  };
};
