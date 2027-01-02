import { httpClient } from "@/shared/api/http-client";
import type { Promotion, PromotionRequest } from "../types/promotions.types";
import {
  VALUE_BY_KEY,
  mapPricing,
  mapPromotion,
  mapRequest,
  num,
  rec,
} from "./promotions-mapper";

export interface PromotionsListResult<T> {
  items: T[];
  total: number;
  count: number | null;
}

const fetchList = async <T>(
  path: string,
  query: { search: string; type: string; status: string; page: number },
  map: (raw: unknown) => T,
  countKey: string,
  sendStatus: boolean,
): Promise<PromotionsListResult<T>> => {
  const params: Record<string, string | number> = {
    page: query.page,
    perPage: 10,
  };
  if (query.search.trim()) params.search = query.search.trim();
  if (query.type !== "all") params.type = query.type;
  if (sendStatus && query.status in VALUE_BY_KEY)
    params.status = VALUE_BY_KEY[query.status];
  const { data } = await httpClient.get(path, { params });
  const payload = rec(rec(data).data);
  const pagination = rec(payload.pagination);
  const kpis = rec(payload.kpis);
  return {
    items: Array.isArray(payload.items) ? payload.items.map(map) : [],
    total: num(pagination.total),
    count: payload.kpis ? num(kpis[countKey]) : null,
  };
};

// Status is ignored live on active list; not sent there.
export const fetchActivePromotions = (query: {
  search: string;
  type: string;
  status: string;
  page: number;
}) =>
  fetchList<Promotion>(
    "/v1/admin/promotions/active",
    query,
    mapPromotion,
    "activeCount",
    false,
  );

export const fetchPromotionRequests = (query: {
  search: string;
  type: string;
  status: string;
  page: number;
}) =>
  fetchList<PromotionRequest>(
    "/v1/admin/promotions/requests",
    query,
    mapRequest,
    "pendingCount",
    true,
  );

export const fetchPromotionDetails = async (
  id: number,
): Promise<PromotionRequest> => {
  const { data } = await httpClient.get(`/v1/admin/promotions/${id}`);
  return mapRequest(rec(rec(data).data));
};

export const updatePromotionStatus = async (
  id: number,
  status: number,
  rejectReason?: string,
): Promise<void> => {
  await httpClient.patch(`/v1/admin/promotions/${id}/status`, {
    status,
    ...(rejectReason ? { rejectReason } : {}),
  });
};

import type { PromotionPricingResult } from "./promotions-mapper";

export type { PromotionPricingResult };

export const fetchPromotionPricing =
  async (): Promise<PromotionPricingResult> => {
    const { data } = await httpClient.get("/v1/admin/promotions/pricing");
    return mapPricing(rec(data).data);
  };

export const updatePromotionPricing = async (values: {
  roomPrice: number;
  packagePrice: number;
  bannerPrice: number;
}): Promise<void> => {
  await httpClient.put("/v1/admin/promotions/pricing/update", values);
};
