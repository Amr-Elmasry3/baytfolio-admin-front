import {
  Archive,
  Star,
  Megaphone,
  Sofa,
  Store,
  Users,
  type LucideIcon,
} from "lucide-react";

import type {
  DashboardMetricId,
  DashboardMetricTone,
} from "../types/dashboard.types";

export const METRIC_ICONS: Record<DashboardMetricId, LucideIcon> = {
  "new-users": Users,
  "new-showrooms": Store,
  "published-rooms": Sofa,
  "published-packages": Archive,
  "published-reviews": Star,
  "started-promotions": Megaphone,
};

export const METRIC_ICON_STYLES: Record<DashboardMetricId, string> = {
  "new-users": "bg-users-stat-neutral-bg text-users-stat-neutral-fg",
  "new-showrooms": "bg-users-stat-success-bg text-users-stat-success-fg",
  "published-rooms": "bg-badge-info-bg text-badge-info-fg",
  "published-packages": "bg-users-stat-warning-bg text-users-stat-warning-fg",
  "published-reviews": "bg-badge-warning-bg text-badge-warning-fg",
  "started-promotions": "bg-badge-error-bg text-badge-error-fg",
};

export const METRIC_DESCRIPTION_STYLES: Record<DashboardMetricTone, string> = {
  success: "text-users-stat-success-fg",
  warning: "text-users-stat-warning-fg",
  danger: "text-badge-error-fg",
  muted: "text-text-muted",
};
