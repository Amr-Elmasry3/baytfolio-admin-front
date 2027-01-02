import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";
import {
  fetchActivePromotions,
  fetchPromotionRequests,
} from "../api/promotions.api";
import { promotionsCurrentData } from "../data/promotions-current.data";
import { promotionRequestsData } from "../data/promotions-requests.data";
import { promotionsParams } from "../utils/promotions-params";

export const isApiConfigured =
  Boolean(import.meta.env.VITE_API_URL) && import.meta.env.MODE !== "test";

const TYPE_LABEL: Record<string, string> = {
  room: "غرفة",
  package: "باقة",
  banner: "Banner",
};
const STATUS_LABEL: Record<string, string> = {
  pending: "بانتظار المراجعة",
  active: "نشط",
  expired: "منتهي",
  rejected: "مرفوض",
};

export const usePromotions = () => {
  const [{ tab, search, type, status, page }, setParams] =
    useQueryStates(promotionsParams);
  const query = { search, type, status, page };
  const activeQuery = useQuery({
    queryKey: ["admin-promotions-active", search, type, page],
    queryFn: () => fetchActivePromotions(query),
    enabled: isApiConfigured,
  });
  const requestsQuery = useQuery({
    queryKey: ["admin-promotions-requests", search, type, status, page],
    queryFn: () => fetchPromotionRequests(query),
    enabled: isApiConfigured,
  });
  const mockCurrent = useMemo(
    () =>
      promotionsCurrentData.filter(
        (p) =>
          (!search.trim() ||
            p.content.title.includes(search.trim()) ||
            p.showroom.includes(search.trim())) &&
          (type === "all" || p.type === TYPE_LABEL[type]),
      ),
    [search, type],
  );
  const mockRequests = useMemo(
    () =>
      promotionRequestsData.filter(
        (p) =>
          (!search.trim() ||
            p.content.title.includes(search.trim()) ||
            p.showroom.includes(search.trim())) &&
          (type === "all" || p.type === TYPE_LABEL[type]) &&
          (status === "all" || p.status === STATUS_LABEL[status]),
      ),
    [search, type, status],
  );
  const current = isApiConfigured
    ? (activeQuery.data?.items ?? [])
    : mockCurrent.slice((page - 1) * 10, page * 10);
  const requests = isApiConfigured
    ? (requestsQuery.data?.items ?? [])
    : mockRequests.slice((page - 1) * 10, page * 10);
  return {
    tab,
    search,
    type,
    status,
    page,
    setParams,
    current,
    requests,
    currentTotal: isApiConfigured
      ? (activeQuery.data?.total ?? 0)
      : mockCurrent.length,
    requestsTotal: isApiConfigured
      ? (requestsQuery.data?.total ?? 0)
      : mockRequests.length,
    activeCount: isApiConfigured
      ? (activeQuery.data?.count ?? null)
      : promotionsCurrentData.length,
    pendingCount: isApiConfigured
      ? (requestsQuery.data?.count ?? null)
      : promotionRequestsData.length,
    isLoading:
      isApiConfigured &&
      (tab === "requests" ? requestsQuery.isLoading : activeQuery.isLoading),
    isError:
      isApiConfigured &&
      (tab === "requests" ? requestsQuery.isError : activeQuery.isError),
  };
};
