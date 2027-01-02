import type { DashboardStat } from "../types/dashboard.types";
import { StatCard } from "../atoms/stat-card";

export const DashboardStats = ({ stats }: { stats: DashboardStat[] }) => {
  return (
    <section className="grid gap-4 min-[500px]:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.key} stat={stat} />
      ))}
    </section>
  );
};
