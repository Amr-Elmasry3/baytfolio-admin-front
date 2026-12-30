import type {
  ContractStatus,
  ContentGrowthPoint,
  ShowroomStatus,
} from "../components/platform-analytics/types/platform-analytics.types";
import type {
  ActiveShowroom,
  ExpiringContract,
  RecentActivity,
} from "./dashboard-insights.types";
import type { DashboardMetric } from "./dashboard.types";
import type { NeedsAttentionItem } from "./needs-attention.types";
import type { PriorityItem } from "./priority-items.types";

// Every block is nullable in the mapped response: a block absent
// from /v1/admin/dashboard falls back to mock data in the hook and
// stays visible until the backend returns it. Returned empty lists
// stay empty and render «لا يوجد حاليًا».
export interface AdminDashboardData {
  metrics: DashboardMetric[] | null;
  contentGrowth: {
    points: ContentGrowthPoint[];
    footerLabel: string;
    footerValue: string;
  } | null;
  showroomStatus: {
    total: number;
    statuses: ShowroomStatus[];
    footerLabel: string;
    footerValue: string;
  } | null;
  contractStatus: {
    total: number;
    statuses: ContractStatus[];
    footerLabel: string;
    footerValue: string;
  } | null;
  needsAttention: NeedsAttentionItem[] | null;
  priorityItems: PriorityItem[] | null;
  topShowrooms: ActiveShowroom[] | null;
  recentActivities: RecentActivity[] | null;
  expiringContracts: ExpiringContract[] | null;
}
