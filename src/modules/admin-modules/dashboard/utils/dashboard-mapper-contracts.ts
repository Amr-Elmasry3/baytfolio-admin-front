import type { AdminDashboardData } from "../types/dashboard-data.types";
import {
  asRecord,
  pickNumber,
  pickString,
  type RecordValue,
} from "./dashboard-mapper-helpers";
import { hasList, listFrom } from "./dashboard-mapper-lists";

export const mapExpiringContracts = (
  root: RecordValue,
): AdminDashboardData["expiringContracts"] => {
  if (
    !hasList(root, [
      "expiring_contracts_list",
      "contracts_expiring_list",
      "expiringContracts",
      "contracts_near_expiry",
      "near_expiry_contracts_list",
    ])
  )
    return null;
  const raw = listFrom(root, [
    "expiring_contracts_list",
    "contracts_expiring_list",
    "expiringContracts",
    "contracts_near_expiry",
    "near_expiry_contracts_list",
  ]);
  const items = raw.flatMap((item, index) => {
    const r = asRecord(item);
    const organization = pickString(r, [
      "showroomName",
      "organization",
      "showroom_name",
      "name",
      "company",
    ]);
    const remainingDays = pickNumber(r, [
      "daysRemaining",
      "remaining_days",
      "remainingDays",
      "days_left",
      "days_remaining",
    ]);
    if (!organization || remainingDays === null) return [];
    return [
      {
        id: pickString(r, ["id"]) ?? `contract-${index + 1}`,
        organization,
        expiryDate:
          pickString(r, [
            "endDate",
            "expiry_date",
            "expiryDate",
            "ends_at",
            "end_date",
          ]) ?? "",
        contractNumber: pickString(r, ["contractNumber"]) ?? undefined,
        remainingText: pickString(r, ["remainingText"]) ?? undefined,
        remainingDays,
      },
    ];
  });
  return items;
};
