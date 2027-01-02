import { SectionCard } from "../../atoms/section-card";

import { Calendar, FileText, Hourglass, Wallet } from "lucide-react";

import type { ShowroomContract } from "../../types/showroom-profile.types";

interface ContractDetailsCardProps {
  contract: ShowroomContract;
}

export const ContractDetailsCard = ({ contract }: ContractDetailsCardProps) => {
  const stats = [
    {
      key: "start",
      label: "تاريخ بداية العقد",
      value: contract.startDate,
      icon: Calendar,
    },
    {
      key: "end",
      label: "تاريخ نهاية العقد",
      value: contract.endDate,
      icon: Calendar,
    },
    {
      key: "remaining",
      label: "المدة المتبقية",
      value:
        contract.remainingDays === null
          ? "—"
          : `متبقي ${contract.remainingDays} يومًا`,
      icon: Hourglass,
    },
    {
      key: "value",
      label: "قيمة العقد",
      value:
        contract.value === null
          ? "—"
          : `${contract.value.toLocaleString("en-US")} ج.م`,
      caption: "قيمة الاشتراك السنوي التعاقدي",
      icon: Wallet,
    },
  ];

  return (
    <SectionCard
      icon={FileText}
      title="بيانات العقد"
      description="تفاصيل وبيانات العقد التجاري الساري مع منصة BaytFolio."
      badge={contract.stateLabel}
      badgeClassName="bg-success/10 text-success"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.key}
              className="rounded-xl bg-background p-4 text-center"
            >
              <span className="flex items-center justify-center gap-1.5 text-xs text-text-secondary">
                <Icon className="size-3.5" />
                {stat.label}
              </span>

              <p className="mt-2 text-lg font-bold text-text-primary">
                {stat.value}
              </p>

              {"caption" in stat && stat.caption && (
                <p className="mt-1 text-[11px] text-text-secondary">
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
