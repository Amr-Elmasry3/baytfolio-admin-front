import { StatCardIcon, Progress } from "@/shared/components/ui";

import { IdCard, ScrollText, ShieldAlert, ShieldCheck } from "lucide-react";

import { statsStyles } from "../constants/activity-log.constants";

import type { ActivityLogKpis } from "../api/activity-log.api";
import type { ActivityLogStat } from "../types/activity-log.types";

interface ActivityLogStatsProps {
  kpis: ActivityLogKpis | null;
}

export const ActivityLogStats = ({ kpis }: ActivityLogStatsProps) => {
  const activityLogStats: ActivityLogStat[] = [
    {
      key: "total",
      title: "إجمالي العمليات اليوم",
      value: kpis?.today ?? null,
      footerStart: "معدل النشاط التخيلي",
      footerEnd: "—",
      progress: 68,
      icon: ScrollText,
    },
    {
      key: "critical",
      title: "الإجراءات الحساسة / الحرجة",
      value: kpis?.sensitiveCount ?? null,
      badge: "تتطلب تدقيقًا",
      footerStart: "صلاحيات، كاش، إيقافات",
      footerEnd: "—",
      progress: 40,
      icon: ShieldAlert,
    },
    {
      key: "admins",
      title: "المشرفون المتفاعلون اليوم",
      value: kpis?.uniqueAdmins ?? null,
      subtitle:
        kpis?.totalAdmins != null
          ? `من أصل ${kpis.totalAdmins} مسؤول`
          : undefined,
      footerStart: "جلسات نشطة حاليًا",
      footerEnd: "—",
      progress: 58,
      icon: IdCard,
    },
    {
      key: "denied",
      title: "محاولات الوصول المرفوضة",
      value: kpis?.rejectedAttempts ?? null,
      footerStart: "جدار الحماية الإداري (WAF)",
      footerEnd: "—",
      progress: 100,
      icon: ShieldCheck,
    },
  ];
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {activityLogStats.map((stat) => (
        <article
          key={stat.key}
          className="flex flex-col justify-between rounded-xl border border-border bg-white p-4 shadow-sm"
        >
          <div className="flex items-start gap-3">
            <StatCardIcon
              icon={stat.icon}
              className={statsStyles[stat.key].iconClassName}
            />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-medium text-text-secondary">
                  {stat.title}
                </p>

                {stat.badge && (
                  <span
                    className={`rounded-sm px-1.5 py-0.5 text-[10px] font-semibold ${statsStyles[stat.key].badgeClassName ?? ""}`}
                  >
                    {stat.badge}
                  </span>
                )}
              </div>

              {stat.subtitle && (
                <p className="mt-0.5 text-[11px] text-text-secondary">
                  {stat.subtitle}
                </p>
              )}
            </div>
          </div>

          <p className="mt-3 text-3xl font-bold leading-none text-primary">
            {stat.value ?? "—"}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
            <span className="text-text-secondary">{stat.footerStart}</span>

            <span
              className={`font-semibold text-text-secondary ${statsStyles[stat.key].footerEndClassName ?? ""}`}
            >
              {stat.footerEnd}
            </span>
          </div>

          <Progress
            value={stat.progress}
            aria-label={stat.title}
            indicatorClassName={statsStyles[stat.key].progressClassName}
          />
        </article>
      ))}
    </section>
  );
};
