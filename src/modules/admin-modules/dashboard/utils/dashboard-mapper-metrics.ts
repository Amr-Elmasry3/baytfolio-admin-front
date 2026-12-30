import type {
  DashboardMetric,
  DashboardMetricId,
  DashboardTrend,
} from "../types/dashboard.types";
import {
  asRecord,
  pick,
  pickNumber,
  pickRecord,
  pickString,
  toNumber,
  type RecordValue,
} from "./dashboard-mapper-helpers";

// Real summary keys from GET /v1/admin/dashboard, with light
// snake_case tolerance if the backend naming ever shifts.
const METRICS: Array<{
  id: DashboardMetricId;
  label: string;
  keys: string[];
}> = [
  { id: "new-users", label: "مستخدمون جدد", keys: ["newUsers", "new_users"] },
  {
    id: "new-showrooms",
    label: "معارض جديدة",
    keys: ["newShowrooms", "new_showrooms"],
  },
  {
    id: "published-rooms",
    label: "غرف منشورة",
    keys: ["publishedRooms", "published_rooms"],
  },
  {
    id: "published-packages",
    label: "باقات منشورة",
    keys: ["publishedPackages", "published_packages"],
  },
  {
    id: "published-reviews",
    label: "تقييمات منشورة",
    keys: ["publishedReviews", "published_reviews"],
  },
  {
    id: "started-promotions",
    label: "ترويجات بدأت",
    keys: ["startedPromotions", "started_promotions"],
  },
];

const trendOf = (raw: string | null, change: number | null): DashboardTrend =>
  raw === "up" || raw === "down" || raw === "neutral"
    ? raw
    : change === null || change === 0
      ? "neutral"
      : change > 0
        ? "up"
        : "down";

export const mapMetrics = (root: RecordValue): DashboardMetric[] | null => {
  const summary = pickRecord(root, ["summary"]) ?? root;
  const metrics = METRICS.flatMap(({ id, label, keys }) => {
    const raw = pick(summary, keys);
    const value = toNumber(raw);
    if (value === null) return [];
    const record = asRecord(raw);
    const change = pickNumber(record, [
      "growthPercentage",
      "growth_percentage",
      "changePercentage",
    ]);
    const trend = trendOf(pickString(record, ["trend"]), change);
    const arrow = trend === "up" ? "↗" : trend === "down" ? "↘" : "→";
    return [
      {
        id,
        label,
        value,
        trend,
        changePercentage: change ?? undefined,
        description:
          change === null
            ? "خلال الفترة المحددة"
            : `${arrow} ${Math.abs(change)}% مقارنة بالفترة السابقة`,
        descriptionTone:
          trend === "up"
            ? ("success" as const)
            : trend === "down"
              ? ("danger" as const)
              : ("muted" as const),
      },
    ];
  });
  return metrics.length ? metrics : null;
};
