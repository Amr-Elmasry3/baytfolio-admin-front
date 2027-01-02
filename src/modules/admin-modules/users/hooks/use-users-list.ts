import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";

import { fetchUsers } from "../api/users.api";
import { mockUsers } from "../api/users.mock";
import {
  clampUsersPage,
  usersSearchParams,
} from "../utils/users-search-params";
import { exportUsersCsv } from "../utils/export-users-csv";

const isApiConfigured =
  Boolean(import.meta.env.VITE_API_URL) && import.meta.env.MODE !== "test";

export function useUsersList() {
  const [
    { search, status, loginMethod, sortOrder, page, pageSize },
    setUsersSearchParams,
  ] = useQueryStates(usersSearchParams);

  // Sort oldest, Apple, pending-deletion and deleted are UI-only:
  // live-tested values are ignored or undocumented, so they never
  // replace the real list with mock data.
  const query = useQuery({
    queryKey: [
      "admin-users",
      search,
      status === "active" || status === "suspended" ? status : "all",
      loginMethod === "apple" ? "all" : loginMethod,
      page,
      pageSize,
    ],
    queryFn: () => fetchUsers({ search, status, loginMethod, page, pageSize }),
    enabled: isApiConfigured,
  });

  const mockFiltered = useMemo(() => {
    const searchValue = search.trim().toLowerCase();
    return mockUsers
      .filter((user) => {
        const matchesSearch =
          !searchValue ||
          user.name.toLowerCase().includes(searchValue) ||
          user.email.toLowerCase().includes(searchValue) ||
          user.phone.toLowerCase().includes(searchValue);
        return (
          matchesSearch &&
          (status === "all" || user.status === status) &&
          (loginMethod === "all" || user.loginMethod === loginMethod)
        );
      })
      .sort((a, b) => {
        const comparison = a.createdAt.localeCompare(b.createdAt);
        return sortOrder === "newest" ? -comparison : comparison;
      });
  }, [search, status, loginMethod, sortOrder]);

  const totalPages = isApiConfigured
    ? (query.data?.lastPage ?? 1)
    : Math.ceil(mockFiltered.length / pageSize);
  const safePage = clampUsersPage(page, totalPages);
  const paginatedUsers = isApiConfigured
    ? (query.data?.items ?? [])
    : mockFiltered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return {
    search,
    status,
    loginMethod,
    sortOrder,
    rawPage: page,
    currentPage: safePage,
    pageSize,
    totalPages,
    totalItems: isApiConfigured
      ? (query.data?.total ?? 0)
      : mockFiltered.length,
    paginatedUsers,
    stats: isApiConfigured ? (query.data?.stats ?? null) : undefined,
    isLoading: isApiConfigured && query.isLoading,
    isError: isApiConfigured && query.isError,
    onSearchChange: (value: string) =>
      setUsersSearchParams({ search: value, page: 1 }),
    onStatusChange: (value: string) =>
      setUsersSearchParams({ status: value as typeof status, page: 1 }),
    onLoginMethodChange: (value: string) =>
      setUsersSearchParams({
        loginMethod: value as typeof loginMethod,
        page: 1,
      }),
    onSortOrderChange: (value: string) =>
      setUsersSearchParams({ sortOrder: value as typeof sortOrder, page: 1 }),
    onPageChange: (nextPage: number) =>
      setUsersSearchParams({ page: nextPage }),
    onPageSizeChange: (size: number) =>
      setUsersSearchParams({ pageSize: size, page: 1 }),
    onReset: () =>
      setUsersSearchParams({
        search: "",
        status: "all",
        loginMethod: "all",
        sortOrder: "newest",
        page: 1,
        pageSize: 20,
      }),
    onExportCsv: () => exportUsersCsv(paginatedUsers),
  };
}
