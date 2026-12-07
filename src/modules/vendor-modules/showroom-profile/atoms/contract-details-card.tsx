import { Calendar, FileText, Hourglass, Wallet } from "lucide-react";

import { contractData } from "../data/contract.data";
import { SectionCard } from "./section-card";

const contractStats = [
  {
    key: "start",
    label: "تاريخ بداية العقد",
    value: contractData.startDate,
    icon: Calendar,
  },
  {
    key: "end",
    label: "تاريخ نهاية العقد",
    value: contractData.endDate,
    icon: Calendar,
  },
  {
    key: "remaining",
    label: "المدة المتبقية",
    value: `متبقي ${contractData.remainingDays} يومًا`,
    icon: Hourglass,
  },
  {
    key: "value",
    label: "قيمة العقد",
    value: `${contractData.value.toLocaleString("en-US")} ج.م`,
    caption: "قيمة الاشتراك السنوي التعاقدي",
    icon: Wallet,
  },
];

export const ContractDetailsCard = () => {
  return (
    <SectionCard
      icon={FileText}
      title="بيانات العقد"
      description="تفاصيل وبيانات العقد التجاري الساري مع منصة BaytFolio."
      badge={contractData.stateLabel}
      badgeClassName="bg-success/10 text-success"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {contractStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.key}
              className="rounded-xl bg-background p-4 text-center"
            >
              <span className="flex items-center justify-center gap-1.5 text-xs text-text-muted">
                <Icon className="size-3.5" />
                {stat.label}
              </span>

              <p className="mt-2 text-lg font-bold text-text-primary">
                {stat.value}
              </p>

              {stat.caption && (
                <p className="mt-1 text-[11px] text-text-muted">
                  {stat.caption}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
};
