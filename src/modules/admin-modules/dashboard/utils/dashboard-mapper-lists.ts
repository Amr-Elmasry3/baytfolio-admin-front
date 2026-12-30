import type { AdminDashboardData } from "../types/dashboard-data.types";
import {
  asRecord,
  formatCompact,
  pickArray,
  pickNumber,
  pickString,
  type RecordValue,
} from "./dashboard-mapper-helpers";

export const hasList = (root: RecordValue, keys: string[]) =>
  keys.some((key) => key in root);

export const listFrom = (root: RecordValue, keys: string[]) =>
  pickArray(root, keys) ??
  keys.flatMap((key) => {
    const nested = asRecord(root[key]);
    return nested ? (pickArray(nested, ["data", "items", "list"]) ?? []) : [];
  });

export const mapTopShowrooms = (
  root: RecordValue,
): AdminDashboardData["topShowrooms"] => {
  if (
    !hasList(root, [
      "top_showrooms",
      "topShowrooms",
      "top_active_showrooms",
      "active_showrooms_list",
      "most_active_showrooms",
    ])
  )
    return null;
  const raw = listFrom(root, [
    "top_showrooms",
    "topShowrooms",
    "top_active_showrooms",
    "active_showrooms_list",
    "most_active_showrooms",
  ]);
  const items = raw.flatMap((item, index) => {
    const r = asRecord(item);
    const name = pickString(r, ["name", "showroom_name", "title"]);
    if (!name) return [];
    const views = pickNumber(r, ["views", "views_count"]);
    const interactions = pickNumber(r, [
      "interactions",
      "interactions_count",
      "engagement",
    ]);
    return [
      {
        id: pickString(r, ["id"]) ?? `showroom-${index + 1}`,
        name,
        rooms: pickNumber(r, ["roomsCount", "rooms", "rooms_count"]) ?? 0,
        packages:
          pickNumber(r, ["packagesCount", "packages", "packages_count"]) ?? 0,
        views:
          pickString(r, ["views_label"]) ??
          (views !== null ? formatCompact(views) : "0"),
        interactions:
          pickString(r, ["interactions_label"]) ??
          (interactions !== null ? formatCompact(interactions) : "0"),
        city: pickString(r, ["city"]) ?? undefined,
        totalContent: pickNumber(r, ["totalContent"]) ?? undefined,
        growth:
          pickNumber(r, ["growth", "growth_percentage", "change"]) ?? undefined,
      },
    ];
  });
  return items;
};

export const mapRecentActivities = (
  root: RecordValue,
): AdminDashboardData["recentActivities"] => {
  if (
    !hasList(root, [
      "recent_activities",
      "recentActivities",
      "recent_activity",
      "activities",
      "activity_log",
      "latest_activities",
    ])
  )
    return null;
  const raw = listFrom(root, [
    "recent_activities",
    "recentActivities",
    "recent_activity",
    "activities",
    "activity_log",
    "latest_activities",
  ]);
  const items = raw.flatMap((item, index) => {
    const r = asRecord(item);
    const title = pickString(r, [
      "title",
      "description",
      "action",
      "message",
      "name",
    ]);
    if (!title) return [];
    const status = pickString(r, ["status", "type", "level"]);
    return [
      {
        id: pickString(r, ["id"]) ?? `activity-${index + 1}`,
        title,
        user: pickString(r, ["user", "user_name", "actor", "by"]) ?? "الإدارة",
        time: pickString(r, ["time", "time_ago", "created_at", "date"]) ?? "",
        status: (["success", "info", "error", "warning"].includes(status ?? "")
          ? status
          : "info") as "success" | "info" | "error" | "warning",
      },
    ];
  });
  return items;
};
