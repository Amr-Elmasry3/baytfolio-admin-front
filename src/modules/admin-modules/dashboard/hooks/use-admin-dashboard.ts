import { useContext, useMemo } from "react";
import {
  QueryClient,
  QueryClientContext,
  useQuery,
} from "@tanstack/react-query";

import { fetchAdminDashboard } from "../api/dashboard.api";
import { dashboardMockData } from "../api/dashboard-mock-data";
import type { AdminDashboardData } from "../types/dashboard-data.types";
import {
  filterExpiringContracts,
  scaleActiveShowrooms,
  scaleDashboardMetrics,
  scalePlatformAnalytics,
} from "../utils/apply-dashboard-filters";
import { useDashboardFilters } from "./use-dashboard-filters";

const isApiConfigured = Boolean(import.meta.env.VITE_API_URL);
// Fallback so the page also renders outside the app provider (tests,
// design preview); the real app always provides its own client.
const fallbackClient = new QueryClient();

export function useAdminDashboard() {
  const { filters, startDate, endDate, scaleFactor } = useDashboardFilters();
  const queryClient = useContext(QueryClientContext) ?? fallbackClient;
  const { period } = filters;
  const customReady = period !== "custom" || Boolean(startDate && endDate);
  // Backend supports this_month/custom only; today/last-7-days stay mock.
  const isMockPeriod = period === "today" || period === "last-7-days";

  const query = useQuery(
    {
      queryKey: ["admin-dashboard", period, startDate, endDate],
      queryFn: () => fetchAdminDashboard({ period, startDate, endDate }),
      enabled: isApiConfigured && customReady && !isMockPeriod,
    },
    queryClient,
  );

  const mockData = useMemo<AdminDashboardData>(() => {
    const analytics = scalePlatformAnalytics(
      {
        contentGrowth: { ...dashboardMockData.contentGrowth!, series: [] },
        showroomStatus: dashboardMockData.showroomStatus!,
        contractStatus: dashboardMockData.contractStatus!,
      },
      scaleFactor,
    );
    return {
      ...dashboardMockData,
      metrics: scaleDashboardMetrics(dashboardMockData.metrics!, scaleFactor),
      contentGrowth: analytics.contentGrowth,
      showroomStatus: analytics.showroomStatus,
      contractStatus: analytics.contractStatus,
      topShowrooms: scaleActiveShowrooms(
        dashboardMockData.topShowrooms!,
        scaleFactor,
      ),
      expiringContracts: filterExpiringContracts(
        dashboardMockData.expiringContracts!,
        period,
      ),
    };
  }, [scaleFactor, period]);

  // Blocks the endpoint does not return stay visible on mock data;
  // returned empty lists stay empty (cards show «لا يوجد حاليًا»).
  const mergedData = useMemo<AdminDashboardData | null>(() => {
    if (!query.data) return null;
    const real = query.data;
    return {
      metrics: real.metrics ?? mockData.metrics,
      contentGrowth: real.contentGrowth ?? mockData.contentGrowth,
      showroomStatus: real.showroomStatus ?? mockData.showroomStatus,
      contractStatus: real.contractStatus ?? mockData.contractStatus,
      needsAttention: real.needsAttention ?? mockData.needsAttention,
      priorityItems: real.priorityItems ?? mockData.priorityItems,
      topShowrooms: real.topShowrooms ?? mockData.topShowrooms,
      recentActivities: real.recentActivities ?? mockData.recentActivities,
      expiringContracts: real.expiringContracts ?? mockData.expiringContracts,
    };
  }, [query.data, mockData]);

  return {
    data: !isApiConfigured || isMockPeriod ? mockData : mergedData,
    isLoading: isApiConfigured && !isMockPeriod && query.isLoading,
    isRefreshing:
      isApiConfigured &&
      !isMockPeriod &&
      query.isFetching &&
      Boolean(query.data),
    isError: isApiConfigured && !isMockPeriod && query.isError && !query.data,
    refresh: () => void query.refetch(),
  };
}
