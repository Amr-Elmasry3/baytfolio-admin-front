import { getAnalyticsTables } from "../utils/analytics-tables-view";
import ActiveShowroomsTable from "./active-showrooms-table";
import ExpiringContractsTable from "./expiring-contracts-table";

import type { AnalyticsData } from "../types/analytics.types";

export default function AnalyticsTables({ data }: { data?: AnalyticsData }) {
  const { activeShowrooms, expiringContracts } = getAnalyticsTables(data);

  return (
    <section
      dir="rtl"
      className="grid grid-cols-1 items-stretch gap-4 2xl:grid-cols-2"
    >
      <ActiveShowroomsTable showrooms={activeShowrooms} />
      <ExpiringContractsTable contracts={expiringContracts} />
    </section>
  );
}
