import { StatCard } from "@/shared/components/ui";

import { UserCheck, UserRoundX, UsersRound } from "lucide-react";

interface UsersPanelStatsProps {
  stats?: { total: number; active: number; suspended: number };
}

export const UsersPanelStats = ({ stats }: UsersPanelStatsProps) => {
  return (
    <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
      <StatCard
        title="إجمالي المستخدمين"
        value={stats?.total ?? "—"}
        description="الحسابات الإدارية المسجلة"
        icon={UsersRound}
        iconClassName="bg-primary/10 text-primary"
      />

      <StatCard
        title="حسابات نشطة"
        value={stats?.active ?? "—"}
        description="تمتلك صلاحية الدخول الحالي"
        icon={UserCheck}
        iconClassName="bg-status-active-bg text-status-active-fg"
      />

      <StatCard
        title="حسابات معطلة"
        value={stats?.suspended ?? "—"}
        description="وصولها إلى بوابة الإدارة مغلق حالياً"
        icon={UserRoundX}
        iconClassName="bg-status-suspended-bg text-status-suspended-fg"
      />
    </div>
  );
};
