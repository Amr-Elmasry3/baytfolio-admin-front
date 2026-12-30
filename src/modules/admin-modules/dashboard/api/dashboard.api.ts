import { httpClient } from "@/shared/api/http-client";

import type { DashboardPeriod } from "../constants/dashboard-periods";
import type { AdminDashboardData } from "../types/dashboard-data.types";
import { mapAdminDashboard } from "../utils/dashboard-mapper";

// Live-verified API periods: this_month and custom. Today/last-7-days
// stay on mock data in the hook and never reach this request.
const API_PERIODS: Record<DashboardPeriod, string> = {
  today: "today",
  "last-7-days": "last_7_days",
  "this-month": "this_month",
  custom: "custom",
};

export interface DashboardQuery {
  period: DashboardPeriod;
  startDate: string;
  endDate: string;
}

export const fetchAdminDashboard = async (
  query: DashboardQuery,
): Promise<AdminDashboardData> => {
  const params: Record<string, string> = {
    period: API_PERIODS[query.period],
  };
  if (query.period === "custom" && query.startDate && query.endDate) {
    params.startDate = query.startDate;
    params.endDate = query.endDate;
  }
  const { data } = await httpClient.get("/v1/admin/dashboard", { params });
  return mapAdminDashboard(data);
};
