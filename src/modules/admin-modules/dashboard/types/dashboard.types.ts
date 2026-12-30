export type DashboardTrend = "up" | "down" | "neutral";

export type DashboardMetricId =
  | "new-users"
  | "new-showrooms"
  | "published-rooms"
  | "published-packages"
  | "published-reviews"
  | "started-promotions";

export type DashboardMetricTone = "success" | "warning" | "danger" | "muted";

export interface DashboardMetric {
  id: DashboardMetricId;
  label: string;
  value: number;
  trend?: DashboardTrend;
  changePercentage?: number;
  description: string;
  descriptionTone: DashboardMetricTone;
}

export interface DashboardOverview {
  metrics: DashboardMetric[];
}
