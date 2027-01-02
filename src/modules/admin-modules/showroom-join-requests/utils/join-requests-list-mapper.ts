import type {
  JoinRequestBusinessTypeOption,
  JoinRequestsKpis,
  JoinRequestStatusOption,
} from "../types/showroom-join-requests.types";
import { record, STATUS_BY_VALUE } from "./join-requests-mapper";

export const mapJoinRequestsMeta = (payload: Record<string, unknown>) => {
  const kpis = record(payload.kpis);
  const filters = record(payload.filters);
  const businessTypes = Array.isArray(filters.businessTypes)
    ? filters.businessTypes
    : [];
  const statuses = Array.isArray(filters.statuses) ? filters.statuses : [];
  return {
    kpis:
      Object.keys(kpis).length > 0
        ? ({
            total: Number(kpis.total ?? 0),
            new: Number(kpis.new ?? 0),
            underReview: Number(kpis.underReview ?? 0),
            contacted: Number(kpis.contacted ?? 0),
            qualified: Number(kpis.qualified ?? 0),
            awaitingAgreement: Number(kpis.awaitingAgreement ?? 0),
            approved: Number(kpis.approved ?? 0),
            rejected: Number(kpis.rejected ?? 0),
            closed: Number(kpis.closed ?? 0),
          } satisfies JoinRequestsKpis)
        : null,
    businessTypes: businessTypes.map((entry) => {
      const row = record(entry);
      return { id: String(row.id ?? ""), name: String(row.name ?? "") };
    }) satisfies JoinRequestBusinessTypeOption[],
    statusOptions: statuses.flatMap((entry) => {
      const row = record(entry);
      const value = STATUS_BY_VALUE[Number(row.value)];
      return value
        ? [
            {
              value,
              label: String(row.label ?? ""),
              count: Number(row.count ?? 0),
            },
          ]
        : [];
    }) satisfies JoinRequestStatusOption[],
  };
};
