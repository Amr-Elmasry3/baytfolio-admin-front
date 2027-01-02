import AnalyticsHeader from "../components/analytics-header";
import AnalyticsOverview from "../components/analytics-overview";
import PlatformActivityChart from "../components/platform-activity-chart";
import CommercialOverview from "../components/commercial-overview";
import AnalyticsTables from "../components/analytics-tables";
import { useAnalytics } from "../hooks/use-analytics";

export const AnalyticsPage = () => {
  const analytics = useAnalytics();
  return (
    <main className="space-y-6 pb-8">
      <AnalyticsHeader
        period={analytics.period}
        startDate={analytics.startDate}
        endDate={analytics.endDate}
        isRefreshing={analytics.isRefreshing}
        onPeriodChange={analytics.onPeriodChange}
        onStartDateChange={analytics.onStartDateChange}
        onEndDateChange={analytics.onEndDateChange}
        onRefresh={analytics.onRefresh}
      />
      <AnalyticsOverview data={analytics.data} />
      <PlatformActivityChart />
      <CommercialOverview data={analytics.data} />
      <AnalyticsTables data={analytics.data} />
    </main>
  );
};
