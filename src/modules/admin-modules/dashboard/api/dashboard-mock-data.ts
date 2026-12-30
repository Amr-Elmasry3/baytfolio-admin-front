import { platformAnalyticsMock } from "../components/platform-analytics/api/platform-analytics.mock";
import type { AdminDashboardData } from "../types/dashboard-data.types";
import { dashboardMock } from "./dashboard.mock";
import {
  activeShowroomsMock,
  expiringContractsMock,
  recentActivitiesMock,
} from "./dashboard-insights.mock";
import { needsAttentionMock } from "./needs-attention.mock";
import { priorityItemsMock } from "./priority-items.mock";

// Mock data for blocks/periods the backend does not return yet
// (visible as designed), and for local preview without an API.
export const dashboardMockData: AdminDashboardData = {
  metrics: dashboardMock.metrics,
  contentGrowth: platformAnalyticsMock.contentGrowth,
  showroomStatus: platformAnalyticsMock.showroomStatus,
  contractStatus: platformAnalyticsMock.contractStatus,
  needsAttention: needsAttentionMock,
  priorityItems: priorityItemsMock,
  topShowrooms: activeShowroomsMock,
  recentActivities: recentActivitiesMock,
  expiringContracts: expiringContractsMock,
};
