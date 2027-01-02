import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";
import { fetchReviews } from "../api/reviews.api";
import { reviewsData } from "../data/reviews.data";
import { reviewsParams } from "../utils/reviews-params";

const isApiConfigured =
  Boolean(import.meta.env.VITE_API_URL) && import.meta.env.MODE !== "test";

const MOCK_STATUS: Record<string, string> = {
  pending: "بانتظار المراجعة",
  published: "منشور",
  rejected: "مرفوض",
  hidden: "مخفي",
};

export const useReviews = () => {
  const [{ search, status, rating, page }, setParams] =
    useQueryStates(reviewsParams);
  const query = useQuery({
    queryKey: ["admin-reviews", search, status, rating, page],
    queryFn: () => fetchReviews({ search, status, rating, page }),
    enabled: isApiConfigured,
  });
  const mockFiltered = useMemo(
    () =>
      reviewsData.filter(
        (r) =>
          (!search.trim() ||
            r.user.name.includes(search.trim()) ||
            r.comment.includes(search.trim())) &&
          (!status || r.status === MOCK_STATUS[status]) &&
          (!rating || Math.round(r.rating) === Number(rating)),
      ),
    [search, status, rating],
  );
  const items = isApiConfigured
    ? (query.data?.items ?? [])
    : mockFiltered.slice((page - 1) * 10, page * 10);
  return {
    search,
    status,
    rating,
    page,
    setParams,
    items,
    total: isApiConfigured ? (query.data?.total ?? 0) : mockFiltered.length,
    totalKpi: isApiConfigured
      ? (query.data?.totalKpi ?? null)
      : reviewsData.length,
    pendingKpi: isApiConfigured
      ? (query.data?.pendingKpi ?? null)
      : reviewsData.filter((r) => r.status === "بانتظار المراجعة").length,
    isLoading: isApiConfigured && query.isLoading,
    isError: isApiConfigured && query.isError,
    isApiConfigured,
  };
};
