import { SectionCard } from "../../atoms/section-card";
import { Progress } from "@/shared/components/ui";

import { CheckCircle2, RotateCw } from "lucide-react";

import { DoorOpen, Package } from "lucide-react";

import type { ContractUsageItem } from "../../types/showroom-profile.types";

interface ContractUsageCardProps {
  usage: ContractUsageItem[];
}

const icons = { rooms: DoorOpen, packages: Package };
const barClasses = { rooms: "bg-brand-navy", packages: "bg-accent" };

export const ContractUsageCard = ({ usage }: ContractUsageCardProps) => {
  return (
    <SectionCard
      icon={RotateCw}
      title="حدود الاستخدام"
      description="متابعة السعة المتاحة والمستهلكة وفق بنود العقد المعتمد."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {usage.map((item) => {
          const percent =
            item.used === null || !item.total
              ? 0
              : Math.round((item.used / item.total) * 1000) / 10;
          const remaining =
            item.used === null || item.total === null
              ? null
              : item.total - item.used;
          const Icon = icons[item.key as keyof typeof icons] ?? DoorOpen;

          return (
            <div
              key={item.key}
              className="rounded-xl border border-border-divider bg-background p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-navy/5 text-brand-navy">
                    <Icon className="size-4.5" />
                  </span>

                  <div>
                    <h3 className="text-sm font-bold text-text-primary">
                      {item.label}
                    </h3>

                    <p className="mt-0.5 text-xs text-text-secondary">
                      {item.caption}
                    </p>
                  </div>
                </div>

                <span className="text-base font-bold text-text-primary">
                  {item.used ?? "—"}
                  <span className="font-medium text-text-secondary">
                    {" "}
                    / {item.total ?? "—"}
                  </span>
                </span>
              </div>

              <Progress
                value={percent}
                indicatorClassName={
                  barClasses[item.key as keyof typeof barClasses]
                }
                className="mt-4"
              />

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-text-secondary">
                  {item.used ?? "—"} {item.unit} مستخدمة من أصل{" "}
                  {item.total ?? "—"} {item.unit}
                </span>

                <span className="font-bold text-text-primary">
                  {percent.toLocaleString("en-US")}%
                </span>
              </div>

              <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-success">
                <CheckCircle2 className="size-4" />
                {remaining === null
                  ? "—"
                  : `متبقي ${remaining} ${item.unit} متاحة للإضافة`}
              </p>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
};
