import { StatCardIcon } from "@/shared/components/ui";

import { activityLogStats } from "../constants/activity-log.constants";

export const ActivityLogStats = () => {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {activityLogStats.map((stat) => (
        <article
          key={stat.key}
          className="flex flex-col justify-between rounded-xl border border-border bg-white p-4 shadow-sm"
        >
          <div className="flex items-start gap-3">
            <StatCardIcon icon={stat.icon} className={stat.iconClassName} />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-medium text-text-secondary">
                  {stat.title}
                </p>

                {stat.badge && (
                  <span
                    className={`rounded-sm px-1.5 py-0.5 text-[10px] font-semibold ${stat.badgeClassName ?? ""}`}
                  >
                    {stat.badge}
                  </span>
                )}
              </div>

              {stat.subtitle && (
                <p className="mt-0.5 text-[11px] text-text-muted">
                  {stat.subtitle}
                </p>
              )}
            </div>
          </div>

          <p className="mt-3 text-3xl font-bold leading-none text-primary">
            {stat.value}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
            <span className="text-text-muted">{stat.footerStart}</span>
            <span
              className={`font-semibold text-text-secondary ${stat.footerEndClassName ?? ""}`}
            >
              {stat.footerEnd}
            </span>
          </div>

          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full ${stat.progressClassName}`}
              style={{ width: `${stat.progress}%` }}
            />
          </div>
        </article>
      ))}
    </section>
  );
};
