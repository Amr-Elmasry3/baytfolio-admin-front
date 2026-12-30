import { needsAttentionMock } from "../api/needs-attention.mock";
import type { AdminDashboardData } from "../types/dashboard-data.types";
import {
  pick,
  pickRecord,
  toNumber,
  type RecordValue,
} from "./dashboard-mapper-helpers";

const NEEDS_KEYS: Record<string, string[]> = {
  "new-showroom-requests": [
    "new_showroom_requests",
    "join_requests",
    "vendor_registrations",
    "pending_registrations",
    "showroom_requests",
  ],
  "rooms-awaiting-review": [
    "rooms_awaiting_review",
    "pending_rooms",
    "rooms_pending_review",
  ],
  "packages-awaiting-review": [
    "packages_awaiting_review",
    "pending_packages",
    "packages_pending_review",
  ],
  "pending-reports": [
    "pending_reports",
    "pending_reviews",
    "reports",
    "flagged_reviews",
  ],
  "expiring-contracts": [
    "expiring_contracts",
    "contracts_expiring",
    "near_expiry_contracts",
  ],
  "suspended-showrooms": [
    "suspended_showrooms",
    "blocked_showrooms",
    "showrooms_suspended",
  ],
};

export const mapNeedsAttention = (
  root: RecordValue,
): AdminDashboardData["needsAttention"] => {
  const container =
    pickRecord(root, [
      "needs_attention",
      "needsAttention",
      "attention",
      "pending_actions",
      "alerts",
    ]) ?? root;
  const items = needsAttentionMock.flatMap((template) => {
    const value = toNumber(
      pick(container, NEEDS_KEYS[template.id]) ??
        pick(root, NEEDS_KEYS[template.id]),
    );
    return value === null ? [] : [{ ...template, value }];
  });
  return items.length ? items : null;
};
