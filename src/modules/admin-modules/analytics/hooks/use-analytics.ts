import { useQuery } from "@tanstack/react-query";
import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";

import { fetchAnalytics } from "../api/analytics.api";
import { ANALYTICS_PERIODS } from "../constants/analytics-overview";

const today = new Date();
const monthStart = new Date(today.getFullYear(), today.getMonth(), 1)
  .toISOString()
  .slice(0, 10);
const monthEnd = today.toISOString().slice(0, 10);

export const useAnalytics = () => {
  const [params, setParams] = useQueryStates({
    period: parseAsStringLiteral(
      ANALYTICS_PERIODS.map((item) => item.value),
    ).withDefault("month"),
    startDate: parseAsString.withDefault(monthStart),
    endDate: parseAsString.withDefault(monthEnd),
  });
  const query = useQuery({
    queryKey: ["admin-analytics", params],
    queryFn: () => fetchAnalytics(params),
    enabled: Boolean(import.meta.env.VITE_API_URL),
  });
  return {
    ...params,
    data: query.data,
    isLoading: query.isLoading,
    isRefreshing: query.isFetching && Boolean(query.data),
    onPeriodChange: (period: typeof params.period) =>
      void setParams({ period }),
    onStartDateChange: (startDate: string) => void setParams({ startDate }),
    onEndDateChange: (endDate: string) => void setParams({ endDate }),
    onRefresh: () => void query.refetch(),
  };
};
