import type { AdminDashboardData } from "../types/dashboard-data.types";
import {
  pickNumber,
  pickRecord,
  type RecordValue,
} from "./dashboard-mapper-helpers";

const money = (value: number | null) =>
  value === null ? "" : ` (${value.toLocaleString("en-US")} ج.م)`;

// commercial{} has no status distribution; map its counts/values into
// the existing contract card rows. Elements without a field stay out.
export const mapCommercial = (
  root: RecordValue,
): AdminDashboardData["contractStatus"] => {
  const commercial = pickRecord(root, ["commercial"]);
  if (!commercial) return null;
  const definitions = [
    {
      key: "active" as const,
      label: "عقود نشطة",
      count: pickNumber(commercial, [
        "activeContractsCount",
        "active_contracts_count",
      ]),
      colorClassName: "text-success",
      trackClassName: "bg-success",
    },
    {
      key: "expiring" as const,
      label: "عقود قريبة من الانتهاء",
      count: pickNumber(commercial, [
        "expiringContractsCount",
        "expiring_contracts_count",
      ]),
      colorClassName: "text-warning",
      trackClassName: "bg-warning",
    },
    {
      key: "under-review" as const,
      label: `طلبات توثيق${money(pickNumber(commercial, ["verificationServicesValue", "verification_services_value"]))}`,
      count: pickNumber(commercial, [
        "verificationRequestsCount",
        "verification_requests_count",
      ]),
      colorClassName: "text-info",
      trackClassName: "bg-info",
    },
    {
      key: "expired" as const,
      label: `ترويجات${money(pickNumber(commercial, ["promotionsValue", "promotions_value"]))}`,
      count: pickNumber(commercial, ["promotionsCount", "promotions_count"]),
      colorClassName: "text-brand-gold-strong",
      trackClassName: "bg-brand-gold-strong",
    },
  ];
  const rows = definitions.filter(
    (row): row is typeof row & { count: number } => row.count !== null,
  );
  if (!rows.length) return null;
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  const contractsValue = pickNumber(commercial, [
    "totalContractsValue",
    "total_contracts_value",
  ]);
  return {
    total:
      pickNumber(commercial, [
        "activeContractsCount",
        "active_contracts_count",
      ]) ?? total,
    statuses: rows.map((row) => ({
      ...row,
      percentage: total ? Math.round((row.count / total) * 100) : 0,
    })),
    footerLabel: "إجمالي قيمة العقود",
    footerValue:
      contractsValue === null
        ? ""
        : `${contractsValue.toLocaleString("en-US")} ج.م`,
  };
};
