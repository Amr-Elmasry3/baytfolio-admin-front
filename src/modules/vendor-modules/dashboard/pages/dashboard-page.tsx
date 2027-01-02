import { Link } from "react-router";

import { BtnV2, PagesHeading } from "@/shared/components/common";
import { ActiveCampaignsCard } from "../components/active-campaigns-card";
import { ContentStatusCard } from "../components/content-status-card";
import { DashboardStats } from "../components/dashboard-stats";
import { LatestReviewsCard } from "../components/latest-reviews-card";
import { UsageLimitsCard } from "../components/usage-limits-card";

import { Layers, Plus } from "lucide-react";
import { useVendorDashboard } from "../hooks/use-vendor-dashboard";

export const DashboardPage = () => {
  const query = useVendorDashboard();
  const data = query.data;
  return (
    <div className="dashboard-page">
      <PagesHeading
        title="نظرة عامة"
        description="ملخص سريع لحالة محتوى معرضك وأهم مؤشرات نشاطك على BaytFolio."
      >
        <div className="flex items-center gap-3">
          <BtnV2 variant="white" asChild>
            <Link to="/vendor/packages/create">
              <Layers />
              إضافة باقة
            </Link>
          </BtnV2>

          <BtnV2 asChild>
            <Link to="/vendor/rooms/create">
              <Plus />
              إضافة غرفة
            </Link>
          </BtnV2>
        </div>
      </PagesHeading>

      {query.isPending ? (
        <p className="rounded-xl bg-card p-6 text-center text-sm text-text-secondary">
          جاري تحميل نظرة عامة...
        </p>
      ) : query.isError || !data ? (
        <div className="rounded-xl bg-card p-6 text-center">
          <p className="text-sm text-text-secondary">
            تعذر تحميل نظرة عامة حاليًا
          </p>
          <BtnV2 className="mt-3" onClick={() => void query.refetch()}>
            إعادة المحاولة
          </BtnV2>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <DashboardStats stats={data.stats} />

          <div className="grid gap-4 grid-cols-1 xl:grid-cols-3">
            <div className="col-span-1 xl:col-span-2">
              <ContentStatusCard groups={data.contentStatus} />
            </div>

            <UsageLimitsCard
              limits={data.usage}
              onRefresh={() => void query.refetch()}
              refreshing={query.isFetching}
            />
          </div>

          <ActiveCampaignsCard />

          <LatestReviewsCard
            reviews={data.reviews}
            average={data.reviewsAverage}
            count={data.reviewsCount}
          />
        </div>
      )}
    </div>
  );
};
