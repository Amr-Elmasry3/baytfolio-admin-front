import type { AdminDashboardData } from "../types/dashboard-data.types";
import type {
  PriorityItemAction,
  PriorityItemStatus,
  PriorityItemType,
} from "../types/priority-items.types";
import {
  asRecord,
  pickArray,
  pickString,
  type RecordValue,
} from "./dashboard-mapper-helpers";

const listFrom = (root: RecordValue, keys: string[]) =>
  pickArray(root, keys) ??
  keys.flatMap((key) => {
    const nested = asRecord(root[key]);
    return nested ? (pickArray(nested, ["data", "items", "list"]) ?? []) : [];
  });

const TYPE_MAP: Record<string, PriorityItemType> = {
  join_request: "join-request",
  registration: "join-request",
  vendor_registration: "join-request",
  room_review: "room-review",
  room: "room-review",
  ownership_dispute: "ownership-dispute",
  report: "ownership-dispute",
  dispute: "ownership-dispute",
  promotion_request: "promotion-request",
  promotion: "promotion-request",
  contract_renewal: "contract-renewal",
  contract: "contract-renewal",
  suspended_showroom: "suspended-showroom",
  suspended: "suspended-showroom",
};
const ACTION_BY_TYPE: Record<PriorityItemType, PriorityItemAction> = {
  "join-request": "review-approve",
  "room-review": "inspect-room",
  "ownership-dispute": "handle-report",
  "promotion-request": "schedule-publish",
  "contract-renewal": "review-contract",
  "suspended-showroom": "inspect-showroom",
};
const STATUSES: PriorityItemStatus[] = [
  "documents-complete",
  "dimensions-review",
  "urgent-dispute-closed",
  "eligibility-verified",
  "notification-sent",
  "awaiting-update",
];

export const mapPriorityItems = (
  root: RecordValue,
): AdminDashboardData["priorityItems"] => {
  const raw = listFrom(root, [
    "priority_items",
    "priorityItems",
    "priorities",
    "pending_items",
    "urgent_items",
    "action_items",
  ]);
  const items = raw.flatMap((item, index) => {
    const r = asRecord(item);
    const title = pickString(r, ["item", "title", "name"]);
    if (!title) return [];
    const rawType = (pickString(r, ["type", "kind", "category"]) ?? "").replace(
      /-/g,
      "_",
    );
    const type = TYPE_MAP[rawType] ?? "join-request";
    const rawStatus = (pickString(r, ["status"]) ?? "").replace(/_/g, "-");
    return [
      {
        id: pickString(r, ["id"]) ?? `priority-${index + 1}`,
        type,
        item: title,
        detail:
          pickString(r, ["detail", "reference", "code", "subtitle"]) ?? "",
        organization:
          pickString(r, [
            "organization",
            "showroom_name",
            "company",
            "location",
          ]) ?? "",
        organizationDetail:
          pickString(r, [
            "organization_detail",
            "organizationDetail",
            "meta",
          ]) ?? "",
        status: (STATUSES.includes(rawStatus as PriorityItemStatus)
          ? rawStatus
          : "awaiting-update") as PriorityItemStatus,
        updatedAt:
          pickString(r, [
            "updated_at",
            "updatedAt",
            "time_ago",
            "created_at",
          ]) ?? "",
        action: ACTION_BY_TYPE[type],
      },
    ];
  });
  return items.length ? items : null;
};
