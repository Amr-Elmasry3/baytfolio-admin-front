import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";

import { fetchJoinRequests } from "../api/join-requests.api";
import { showroomJoinRequestsSearchParams } from "../constants/showroom-join-requests-search-params";
import { exportJoinRequestsToCsv } from "../utils/showroom-join-requests.utils";

const isApiConfigured = Boolean(import.meta.env.VITE_API_URL);

export function useShowroomJoinRequestsPage() {
  const [params, setSearchParams] = useQueryStates(
    showroomJoinRequestsSearchParams,
  );
  // Sort oldest is backend-unsupported (live-tested params are
  // ignored): the control stays UI-only and the real list is
  // never replaced with mock data.
  const dateFrom = params.date;
  const query = useQuery({
    queryKey: [
      "showroom-join-requests",
      params.search,
      params.status,
      params.activityType,
      dateFrom,
      params.page,
      params.pageSize,
    ],
    queryFn: () =>
      fetchJoinRequests({
        search: params.search,
        status: params.status,
        businessTypeId: params.activityType,
        dateFrom,
        page: params.page,
        pageSize: params.pageSize,
      }),
    enabled: isApiConfigured,
  });

  const totalPages = query.data?.lastPage ?? 1;
  const safePage = Math.min(params.page, Math.max(totalPages, 1));
  const paginatedRequests = query.data?.items ?? [];

  return {
    ...params,
    setSearchParams,
    totalCount: query.data?.kpis?.total ?? query.data?.total ?? 0,
    kpis: query.data?.kpis ?? null,
    businessTypes: query.data?.businessTypes ?? [],
    statusOptions: query.data?.statusOptions ?? [],
    filteredCount: query.data?.total ?? 0,
    totalPages,
    safePage,
    paginatedRequests,
    isLoading: query.isLoading,
    isError: query.isError,
    handleReset: () =>
      setSearchParams({
        search: "",
        status: "all",
        activityType: "all",
        date: "all",
        sortOrder: "newest",
        page: 1,
        pageSize: 20,
      }),
    handleRefresh: () => void query.refetch(),
    handleExportCsv: () => exportJoinRequestsToCsv(paginatedRequests),
  };
}
