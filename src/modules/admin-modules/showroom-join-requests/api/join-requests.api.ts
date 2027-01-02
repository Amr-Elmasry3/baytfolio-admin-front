import { httpClient } from "@/shared/api/http-client";

import type {
  JoinRequestBusinessTypeOption,
  JoinRequestsKpis,
  JoinRequestStatusOption,
  OnboardingContractData,
  ShowroomJoinRequest,
  ShowroomJoinRequestStatus,
} from "../types/showroom-join-requests.types";
import {
  mapJoinRequest,
  record,
  STATUS_VALUE,
} from "../utils/join-requests-mapper";
import { mapJoinRequestsMeta } from "../utils/join-requests-list-mapper";

export interface JoinRequestsListResult {
  items: ShowroomJoinRequest[];
  total: number;
  lastPage: number;
  kpis: JoinRequestsKpis | null;
  businessTypes: JoinRequestBusinessTypeOption[];
  statusOptions: JoinRequestStatusOption[];
}

export const fetchJoinRequests = async (query: {
  search: string;
  status: string;
  businessTypeId: string;
  dateFrom: string;
  page: number;
  pageSize: number;
}): Promise<JoinRequestsListResult> => {
  const params: Record<string, string | number> = {
    page: query.page,
    perPage: query.pageSize,
  };
  if (query.search.trim()) params.search = query.search.trim();
  if (query.status !== "all") {
    params.status =
      STATUS_VALUE[query.status as ShowroomJoinRequestStatus] ?? query.status;
  }
  if (query.businessTypeId !== "all") {
    params.businessTypeId = query.businessTypeId;
  }
  if (query.dateFrom === "last7" || query.dateFrom === "last30") {
    params.dateFrom = new Date(
      Date.now() - (query.dateFrom === "last7" ? 7 : 30) * 864e5,
    )
      .toISOString()
      .slice(0, 10);
  }
  const { data } = await httpClient.get("/v1/admin/vendor-registrations", {
    params,
  });
  const payload = record(record(data).data);
  const pagination = record(payload.pagination);
  const items = Array.isArray(payload.items) ? payload.items : [];
  return {
    items: items.map(mapJoinRequest),
    total: Number(pagination.total ?? items.length),
    lastPage: Number(pagination.lastPage ?? 1),
    ...mapJoinRequestsMeta(payload),
  };
};

export const fetchJoinRequest = async (
  id: string,
): Promise<ShowroomJoinRequest> => {
  const { data } = await httpClient.get(`/v1/admin/vendor-registrations/${id}`);
  return mapJoinRequest(record(data).data);
};

export const updateJoinRequestStatus = async (
  id: string,
  status: ShowroomJoinRequestStatus,
  note: string,
): Promise<void> => {
  const base = `/v1/admin/vendor-registrations/${id}`;
  if (status === "approved") {
    await httpClient.post(`${base}/approve`, { notes: note || undefined });
  } else if (status === "rejected") {
    await httpClient.post(`${base}/reject`, { reason: note });
  } else {
    await httpClient.patch(`${base}/status`, {
      status: STATUS_VALUE[status],
      notes: note || undefined,
    });
  }
};

export const setupJoinRequest = async (
  request: ShowroomJoinRequest,
  contract: OnboardingContractData,
): Promise<void> => {
  await httpClient.post(`/v1/admin/vendor-registrations/${request.id}/setup`, {
    name: request.showroomName,
    bio: request.description ?? "",
    status: 1,
    notes: contract.internalNotes || contract.specialTerms || undefined,
    branch: {
      name: request.showroomName,
      city: request.location,
      address: request.location,
      phone: request.phone,
      whatsapp: request.phone,
    },
    contract: {
      contractNumber: `CNT-${request.reference}`,
      startedAt: contract.startDate,
      endAt: contract.endDate,
      amount: Number(contract.baseValue) || 0,
      maxRooms: Number(contract.roomsLimit) || 0,
      maxPackages: Number(contract.packagesLimit) || 0,
    },
    ...(contract.verificationEnabled
      ? {
          verification: {
            month: Number(contract.verificationMonths) || 1,
            monthlyPrice: 0,
            status: 1,
          },
        }
      : {}),
  });
};
