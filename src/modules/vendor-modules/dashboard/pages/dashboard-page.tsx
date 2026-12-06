import { Layers, Plus } from "lucide-react";

import { BtnV2, PagesHeading } from "@/shared/components/common";

import { ActiveCampaignsCard } from "../components/active-campaigns-card";
import { ContentStatusCard } from "../components/content-status-card";
import { DashboardStats } from "../components/dashboard-stats";
import { LatestReviewsCard } from "../components/latest-reviews-card";
import { UsageLimitsCard } from "../components/usage-limits-card";

export const DashboardPage = () => {
  return (
    <>
      <PagesHeading
        title="نظرة عامة"
        description="ملخص سريع لحالة محتوى معرضك وأهم مؤشرات نشاطك على BaytFolio."
      >
        <div className="flex items-center gap-3">
          <BtnV2 variant="white">
            <Layers className="size-4" />
            إضافة باقة
          </BtnV2>

          <BtnV2>
            <Plus className="size-4" />
            إضافة غرفة
          </BtnV2>
        </div>
      </PagesHeading>

      <div className="flex flex-col gap-4">
        <DashboardStats />

        <div className="grid gap-4 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ContentStatusCard />
          </div>

          <UsageLimitsCard />
        </div>

        <ActiveCampaignsCard />

        <LatestReviewsCard />
      </div>
    </>
  );
};
