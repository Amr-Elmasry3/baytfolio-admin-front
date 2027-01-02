import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";

import { fetchJoinRequests } from "../api/join-requests.api";
import { mockShowroomJoinRequests } from "../api/showroom-join-requests.mock";
import { showroomJoinRequestsSearchParams } from "../constants/showroom-join-requests-search-params";
import {
  exportJoinRequestsToCsv,
  filterAndSortJoinRequests,
} from "../utils/showroom-join-requests.utils";

const isApiConfigured = Boolean(import.meta.env.VITE_API_URL);

export function useShowroomJoinRequestsPage() {
  const [params, setSearchParams] = useQueryStates(
    showroomJoinRequestsSearchParams,
  );
  // Sort oldest is accepted by the backend but its effect is
  // unconfirmed, so it stays on mock data. Search, status,
  // business type, date and pagination are real.
  const isMockFilter = params.sortOrder !== "newest";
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

  const mockFiltered = useMemo(
    () =>
      filterAndSortJoinRequests({
        requests: mockShowroomJoinRequests,
        search: params.search,
        status: params.status,
        activityType: params.activityType,
        date: params.date,
        sortOrder: params.sortOrder,
      }),
    [params],
  );
  const useMock = !isApiConfigured || isMockFilter;
  const totalPages = useMock
    ? Math.ceil(mockFiltered.length / params.pageSize)
    : (query.data?.lastPage ?? 1);
  const safePage = Math.min(params.page, Math.max(totalPages, 1));
  const paginatedRequests = useMock
    ? mockFiltered.slice(
        (safePage - 1) * params.pageSize,
        safePage * params.pageSize,
      )
    : (query.data?.items ?? []);

  return {
    ...params,
    setSearchParams,
    totalCount: useMock
      ? mockShowroomJoinRequests.length
      : (query.data?.kpis?.total ?? query.data?.total ?? 0),
    kpis: useMock ? null : (query.data?.kpis ?? null),
    businessTypes: query.data?.businessTypes ?? [],
    statusOptions: query.data?.statusOptions ?? [],
    filteredCount: useMock ? mockFiltered.length : (query.data?.total ?? 0),
    totalPages,
    safePage,
    paginatedRequests,
    isLoading: !useMock && query.isLoading,
    isError: !useMock && query.isError,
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
