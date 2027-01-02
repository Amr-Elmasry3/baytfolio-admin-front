import { COMMERCIAL_STAT_CONFIG } from "../constants/commercial-overview";
import type { AnalyticsData } from "../types/analytics.types";

const fmt = (value: number | null | undefined) =>
  value == null ? "—" : value.toLocaleString("en-US");

export function getCommercialOverview(data?: AnalyticsData) {
  const stats = [
    {
      id: "contracts",
      label: "قيمة العقود المسجلة",
      value: fmt(data?.contractsValue),
      unit: "ج.م",
      detail: "—",
    },
    {
      id: "services",
      label: "قيمة خدمات التوثيق المسجلة",
      value: fmt(data?.verificationsValue),
      unit: "ج.م",
      detail: "—",
    },
    {
      id: "promotions",
      label: "قيمة الترويجات المسجلة",
      value: fmt(data?.promotionsValue),
      unit: "ج.م",
      detail: "—",
    },
    {
      id: "expiring",
      label: "عقود قريبة من الانتهاء",
      value: "—",
      unit: "عقود",
      detail: "—",
    },
  ];
  return stats.map((stat) => {
    const config = COMMERCIAL_STAT_CONFIG[stat.id];
    const isExpiring = stat.id === "expiring";
    return {
      ...stat,
      iconComponent: config.icon,
      description: config.description,
      iconBoxClass: isExpiring
        ? `bg-badge-warning-bg ${config.iconColor}`
        : `bg-background ${config.iconColor}`,
      valueClass: isExpiring ? "text-warning" : "text-text-primary",
      detailClass: isExpiring ? "text-destructive" : "text-text-primary",
    };
  });
}
