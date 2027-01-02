import { ACTIVITY_CHART_SERIES } from "../constants/platform-activity-chart";

export default function PlatformActivityChart() {
  return (
    <section className="rounded-lg border border-border-subtle bg-card p-4 shadow-sm sm:p-5">
      <div className="flex flex-col justify-between gap-3 border-b border-border-divider pb-4 sm:flex-row sm:items-start">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-5 w-1 rounded-full bg-status-info-fg" />
            <h2 className="font-bold text-text-primary">
              نشاط المنصة خلال الفترة
            </h2>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            توزيع النشر، التسجيل، والحملات خلال الفترة المختارة
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {ACTIVITY_CHART_SERIES.map((series) => (
            <div
              key={series.key}
              className="flex items-center gap-1.5 text-[11px] text-text-secondary"
            >
              <span
                className="size-2.5 rounded-sm"
                style={{ backgroundColor: series.color }}
              />
              {series.label}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 py-16 text-center text-sm text-text-muted">
        لا يوجد حاليًا
      </p>
    </section>
  );
}
