import {
  METRIC_DESCRIPTION_STYLES,
  METRIC_ICONS,
  METRIC_ICON_STYLES,
} from "../constants/dashboard-stats";
import type { DashboardMetric } from "../types/dashboard.types";

export function useDashboardStats(data: DashboardMetric[]) {
  return data.map((metric) => ({
    ...metric,
    icon: METRIC_ICONS[metric.id],
    iconClassName: METRIC_ICON_STYLES[metric.id],
    descriptionClassName: METRIC_DESCRIPTION_STYLES[metric.descriptionTone],
  }));
}
