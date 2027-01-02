import { ANALYTICS_STAT_ICONS } from "../constants/analytics-overview";
import type { AnalyticsData } from "../types/analytics.types";

const fmt = (value: number | null | undefined) =>
  value == null ? "—" : value.toLocaleString("en-US");

// Returned totals are platform totals, not new-in-period counts, and no
// growth/change values are returned, so change stays «—».
export function getAnalyticsOverview(data?: AnalyticsData) {
  const stats = [
    {
      id: "users",
      label: "المستخدمون",
      value: fmt(data?.clients),
      description: "إجمالي حسابات العملاء",
      icon: "users",
    },
    {
      id: "showrooms",
      label: "المعارض النشطة",
      value: fmt(data?.showrooms),
      description: "معرض ومصنع نشط",
      icon: "store",
    },
    {
      id: "rooms",
      label: "غرف منشورة",
      value: fmt(data?.rooms),
      description: "غرفة معتمدة للعرض",
      icon: "images",
    },
    {
      id: "packages",
      label: "باقات منشورة",
      value: fmt(data?.packages),
      description: "باقة تأثيث كاملة منسقة",
      icon: "package",
    },
    {
      id: "reviews",
      label: "تقييمات منشورة",
      value: fmt(data?.reviews),
      description: "تقييم عملاء معتمد في الفترة",
      icon: "reviews",
    },
    {
      id: "promotions",
      label: "قيمة الترويجات",
      value: fmt(data?.promotionsValue),
      description: "قيمة الترويجات المسجلة في الفترة",
      icon: "megaphone",
    },
  ];
  return stats.map((stat) => ({
    ...stat,
    change: "—",
    iconComponent: ANALYTICS_STAT_ICONS[stat.icon],
  }));
}
