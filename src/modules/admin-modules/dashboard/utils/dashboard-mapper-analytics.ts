import type { AdminDashboardData } from "../types/dashboard-data.types";
import {
  asRecord,
  pickArray,
  pickNumber,
  pickRecord,
  pickString,
  type RecordValue,
} from "./dashboard-mapper-helpers";

const STATUS_STYLES = {
  showroom: {
    active: ["نشطة", "text-success", "bg-success"],
    pending: ["قيد التفعيل", "text-info", "bg-info"],
    suspended: ["موقوفة", "text-destructive", "bg-destructive"],
    closed: ["مغلقة", "text-text-muted", "bg-text-muted"],
  },
  contract: {
    active: ["سارية", "text-success", "bg-success"],
    expiring: ["قاربة على الانتهاء (14 يوم)", "text-warning", "bg-warning"],
    expired: ["منتهية", "text-destructive", "bg-destructive"],
    "under-review": ["معلقة / قيد المراجعة", "text-info", "bg-info"],
  },
} as const;

const STATUS_KEYS: Record<string, string[]> = {
  active: ["active", "activated", "running"],
  pending: ["pending", "under_activation", "inactive", "waiting"],
  suspended: ["suspended", "blocked", "paused"],
  closed: ["closed", "archived"],
  expiring: ["expiring", "expiring_soon", "near_expiry", "about_to_expire"],
  expired: ["expired", "ended"],
  "under-review": ["under_review", "under-review", "pending_review", "review"],
};

export const mapStatusBlock = (
  root: RecordValue,
  containerKeys: string[],
  kind: "showroom" | "contract",
) => {
  const container = pickRecord(root, containerKeys);
  if (!container) return null;
  const source =
    pickRecord(container, [
      "statuses",
      "distribution",
      "breakdown",
      "by_status",
    ]) ?? container;
  const styles = STATUS_STYLES[kind];
  const rows = (Object.keys(styles) as Array<keyof typeof styles>).flatMap(
    (key) => {
      const count = pickNumber(source, STATUS_KEYS[key]);
      if (count === null) return [];
      const [label, colorClassName, dotClassName] = styles[
        key
      ] as readonly string[];
      return [
        {
          key,
          label,
          count,
          percentage: 0,
          colorClassName,
          dotClassName,
          trackClassName: dotClassName,
        },
      ];
    },
  );
  if (!rows.length) return null;
  const total =
    pickNumber(container, ["total", "total_count", "count"]) ??
    rows.reduce((sum, r) => sum + r.count, 0);
  return {
    total,
    statuses: rows.map((r) => ({
      ...r,
      percentage: total ? Math.round((r.count / total) * 100) : 0,
    })),
    footerLabel:
      pickString(container, ["footer_label", "footerLabel"]) ??
      (kind === "showroom" ? "نسبة الامتثال للسياسات" : "معدل تجديد العقود"),
    footerValue:
      pickString(container, [
        "footer_value",
        "footerValue",
        "compliance_rate",
        "renewal_rate",
      ]) ?? "",
  };
};

export const mapContentGrowth = (
  root: RecordValue,
): AdminDashboardData["contentGrowth"] => {
  const rawPoints =
    pickArray(root, ["activityChart", "activity_chart"]) ??
    pickArray(pickRecord(root, ["contentGrowth", "content_growth"]), [
      "points",
      "data",
      "items",
    ]);
  if (!rawPoints?.length) return null;
  const points = rawPoints.flatMap((item) => {
    const record = asRecord(item);
    const month = pickString(record, ["week", "month", "label", "name"]);
    const rooms = pickNumber(record, [
      "publishedRooms",
      "published_rooms",
      "rooms",
    ]);
    const packages = pickNumber(record, [
      "publishedPackages",
      "published_packages",
      "packages",
    ]);
    return month && rooms !== null && packages !== null
      ? [{ month, rooms, packages }]
      : [];
  });
  if (!points.length) return null;
  const total = points.reduce(
    (sum, point) => sum + point.rooms + point.packages,
    0,
  );
  return {
    points,
    footerLabel: "إجمالي المحتوى المنشور",
    footerValue: `${total} عنصر`,
  };
};
