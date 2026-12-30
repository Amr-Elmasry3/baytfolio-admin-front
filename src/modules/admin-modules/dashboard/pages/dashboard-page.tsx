import { BtnV2 } from "@/shared/components/common";

import {
  ContentGrowthCard,
  ContractStatusCard,
  ShowroomStatusCard,
} from "../components/platform-analytics";

import DashboardHeader from "../components/dashboard-header";
import DashboardInsights from "../components/dashboard-insights";
import DashboardStats from "../components/dashboard-stats";
import NeedsAttention from "../components/needs-attention";
import PriorityItems from "../components/priority-items";
import { useAdminDashboard } from "../hooks/use-admin-dashboard";

const SkeletonBlock = ({ className }: { className: string }) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-md bg-muted ${className}`}
  />
);

export default function DashboardPage() {
  const { data, isLoading, isRefreshing, isError, refresh } =
    useAdminDashboard();

  const hasAnalytics = Boolean(
    data?.contentGrowth || data?.showroomStatus || data?.contractStatus,
  );

  return (
    <div className="space-y-6">
      <DashboardHeader onRefresh={refresh} isRefreshing={isRefreshing} />

      {isLoading && (
        <div aria-label="جاري تحميل مؤشرات لوحة التحكم" className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonBlock key={index} className="min-h-[120px]" />
            ))}
          </div>
          <SkeletonBlock className="min-h-[316px]" />
        </div>
      )}

      {isError && (
        <div className="flex flex-col items-center gap-4 rounded-md border border-border-subtle bg-card p-10 text-center shadow-sm">
          <p className="text-sm text-text-muted">
            تعذر تحميل مؤشرات لوحة التحكم. تحقق من الاتصال وحاول مرة أخرى.
          </p>
          <BtnV2 type="button" onClick={refresh}>
            إعادة المحاولة
          </BtnV2>
        </div>
      )}

      {data && !isError && (
        <>
          {/* Blocks without endpoint data stay visible on mock data. */}
          {data.metrics && <DashboardStats data={data.metrics} />}

          {hasAnalytics && (
            <section
              aria-labelledby="platform-analytics-heading"
              className="space-y-4"
            >
              <header>
                <h2
                  id="platform-analytics-heading"
                  className="text-xl font-bold text-text-primary"
                >
                  مؤشرات المنصة
                </h2>
                <p className="mt-1 text-sm text-text-muted">
                  تحليلات نمو المنصة وتوزيع حالاتها التشغيلية
                </p>
              </header>

              <div
                aria-label="مؤشرات المنصة"
                className="grid grid-cols-1 gap-4 min-[1025px]:max-[1280px]:grid-cols-2 min-[1281px]:grid-cols-4"
              >
                {data.contentGrowth && (
                  <ContentGrowthCard data={data.contentGrowth} />
                )}
                {data.showroomStatus && (
                  <ShowroomStatusCard data={data.showroomStatus} />
                )}
                {data.contractStatus && (
                  <ContractStatusCard data={data.contractStatus} />
                )}
              </div>
            </section>
          )}

          {data.needsAttention && <NeedsAttention data={data.needsAttention} />}
          {data.priorityItems && <PriorityItems data={data.priorityItems} />}
          <DashboardInsights data={data} />
        </>
      )}
    </div>
  );
}
