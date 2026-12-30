import { useDashboardInsights } from "../hooks/use-dashboard-insights";
import type { AdminDashboardData } from "../types/dashboard-data.types";
import ExpiringContractsCard from "./expiring-contracts-card";
import RecentActivityCard from "./recent-activity-card";
import TopActiveShowroomsCard from "./top-active-showrooms-card";

// Unsupported cards stay visible on mock data; returned empty
// lists render «لا يوجد حاليًا» inside their card.
export default function DashboardInsights({
  data,
}: {
  data: AdminDashboardData;
}) {
  const { onShowAllShowrooms, onShowAllActivities, onShowAllContracts } =
    useDashboardInsights();

  return (
    <section
      aria-label="تفاصيل نشاط المنصة والعقود"
      className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3"
    >
      {data.topShowrooms && (
        <TopActiveShowroomsCard
          showrooms={data.topShowrooms}
          onShowAll={onShowAllShowrooms}
        />
      )}
      {data.recentActivities && (
        <RecentActivityCard
          activities={data.recentActivities}
          onShowAll={onShowAllActivities}
        />
      )}
      {data.expiringContracts && (
        <ExpiringContractsCard
          contracts={data.expiringContracts}
          onShowAll={onShowAllContracts}
        />
      )}
    </section>
  );
}
