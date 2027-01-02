import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";

import { fetchShowrooms } from "../api/showrooms.api";
import { mockShowrooms } from "../api/showrooms.mock";
import type { ShowroomsFiltersState } from "../components/showrooms-filters";
import { showroomsSearchParams } from "../utils/showrooms-search-params";
import { exportShowroomsToCsv } from "../utils/showrooms-table.utils";

const isApiConfigured =
  Boolean(import.meta.env.VITE_API_URL) && import.meta.env.MODE !== "test";

export function useShowroomsPage() {
  const [params, setParams] = useQueryStates(showroomsSearchParams);
  const {
    search,
    activity,
    showroomStatus,
    contractStatus,
    sort,
    page: currentPage,
    pageSize,
  } = params;

  // Activity, sort, and contract expiring/expired are UI-only:
  // live-tested params are ignored or semantics unconfirmed, so
  // they never replace the real list with mock data.
  const query = useQuery({
    queryKey: [
      "admin-showrooms",
      search,
      showroomStatus,
      contractStatus === "active" ? contractStatus : "all",
      currentPage,
      pageSize,
    ],
    queryFn: () =>
      fetchShowrooms({
        search,
        showroomStatus,
        contractStatus,
        page: currentPage,
        pageSize,
      }),
    enabled: isApiConfigured,
  });

  const mockFiltered = useMemo(() => {
    const queryText = search.trim().toLowerCase();
    return mockShowrooms
      .filter((showroom) => {
        const matchesSearch =
          !queryText ||
          [
            showroom.name,
            showroom.reference,
            showroom.managerName,
            showroom.managerPhone,
          ].some((field) => field.toLowerCase().includes(queryText));
        return (
          matchesSearch &&
          (activity === "all" || showroom.activity === activity) &&
          (showroomStatus === "all" || showroom.status === showroomStatus) &&
          (contractStatus === "all" ||
            showroom.contractStatus === contractStatus)
        );
      })
      .sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name, "ar");
        const cmp = a.reference.localeCompare(b.reference, "en", {
          numeric: true,
        });
        return sort === "latest" ? -cmp : cmp;
      });
  }, [search, activity, showroomStatus, contractStatus, sort]);

  const totalPages = isApiConfigured
    ? (query.data?.lastPage ?? 1)
    : Math.ceil(mockFiltered.length / pageSize);
  const displayPage = totalPages === 0 ? 1 : Math.min(currentPage, totalPages);
  const paginatedShowrooms = isApiConfigured
    ? (query.data?.items ?? [])
    : mockFiltered.slice((displayPage - 1) * pageSize, displayPage * pageSize);

  return {
    filters: { search, activity, showroomStatus, contractStatus, sort },
    displayPage,
    totalPages,
    totalItems: isApiConfigured
      ? (query.data?.total ?? 0)
      : mockFiltered.length,
    pageSize,
    paginatedShowrooms,
    kpis: isApiConfigured ? (query.data?.kpis ?? null) : undefined,
    isLoading: isApiConfigured && query.isLoading,
    isError: isApiConfigured && query.isError,
    handleFiltersChange: (filters: ShowroomsFiltersState) =>
      setParams({ ...filters, page: 1 }),
    handleReset: () =>
      setParams({
        search: "",
        activity: "all",
        showroomStatus: "all",
        contractStatus: "all",
        sort: "latest",
        page: 1,
        pageSize: 8,
      }),
    handlePageSizeChange: (size: number) =>
      setParams({ pageSize: size as typeof pageSize, page: 1 }),
    handlePageChange: (nextPage: number) => setParams({ page: nextPage }),
    handleExportCsv: () => exportShowroomsToCsv(paginatedShowrooms),
  };
}
