import { httpClient } from "@/shared/api/http-client";

import type { ShowroomDetails } from "../types/showroom-details";
import type { Showroom } from "../types/showroom";
import {
  mapShowroom,
  mapShowroomDetails,
  record,
} from "../utils/showrooms-mapper";

export type ShowroomsKpis = {
  totalShowrooms: number;
  activeContracts: number;
  needingRenewal: number;
  suspendedOrInactive: number;
};

export type ShowroomsListResult = {
  items: Showroom[];
  total: number;
  lastPage: number;
  kpis: ShowroomsKpis | null;
};

const num = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : 0;

export const fetchShowrooms = async (query: {
  search: string;
  showroomStatus: string;
  contractStatus: string;
  page: number;
  pageSize: number;
}): Promise<ShowroomsListResult> => {
  const params: Record<string, string | number> = {
    page: query.page,
    perPage: query.pageSize,
  };
  if (query.search.trim()) params.search = query.search.trim();
  // Live-tested 2027-01-02: status 1=نشط, 3=موقوف.
  if (query.showroomStatus === "active") params.status = 1;
  if (query.showroomStatus === "suspended") params.status = 3;
  // Only contractStatus=1 (ساري) semantics are confirmed live;
  // expiring/expired stay UI-only (see module docs).
  if (query.contractStatus === "active") params.contractStatus = 1;

  const { data } = await httpClient.get("/v1/admin/showrooms", { params });
  const payload = record(record(data).data);
  const pagination = record(payload.pagination);
  const kpis = record(payload.kpis);

  return {
    items: Array.isArray(payload.items) ? payload.items.map(mapShowroom) : [],
    total: num(pagination.total),
    lastPage: Math.max(num(pagination.lastPage), 1),
    kpis: payload.kpis
      ? {
          totalShowrooms: num(kpis.totalShowrooms),
          activeContracts: num(kpis.activeContracts),
          needingRenewal: num(kpis.needingRenewal),
          suspendedOrInactive: num(kpis.suspendedOrInactive),
        }
      : null,
  };
};

export const fetchShowroomDetails = async (
  showroomId: string,
): Promise<ShowroomDetails> => {
  const { data } = await httpClient.get(`/v1/admin/showrooms/${showroomId}`);
  return mapShowroomDetails(record(data).data);
};
