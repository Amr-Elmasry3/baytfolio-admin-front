import { Badge, RadioGroupItem } from "@/shared/components/ui";
import { BtnV2 } from "@/shared/components/common";

import { Minus, Plus } from "lucide-react";

import type { VerificationPlan } from "../../constants/verification.constants";

interface VerificationPlanCardProps {
  plan: VerificationPlan;
  selected: boolean;
  customMonths: number;
  price: number | null;
  onCustomMonthsChange: (months: number) => void;
}

export const VerificationPlanCard = ({
  plan,
  selected,
  customMonths,
  price,
  onCustomMonthsChange,
}: VerificationPlanCardProps) => {
  const isCustom = plan.key === "custom";

  return (
    <label
      htmlFor={`verification-plan-${plan.key}`}
      className={`relative flex cursor-pointer flex-col gap-3 rounded-xl border bg-card p-4 transition-colors ${
        selected
          ? "border-brand-navy ring-1 ring-brand-navy"
          : "border-border-divider"
      }`}
    >
      <span className="flex items-start justify-between gap-2">
        <div className="flex-1 flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-text-primary">
            {plan.label}
          </span>

          <RadioGroupItem
            id={`verification-plan-${plan.key}`}
            value={plan.key}
          />
        </div>

        {plan.badge && (
          <Badge className="shrink-0 bg-brand-navy text-primary-foreground">
            {plan.badge}
          </Badge>
        )}
      </span>

      <span className="text-xs text-text-secondary">{plan.caption}</span>

      {isCustom ? (
        <span
          className="flex items-center justify-between rounded-lg border border-border-divider bg-background px-2 py-1.5"
          onClick={(event) => event.preventDefault()}
        >
          <BtnV2
            type="button"
            variant="white"
            size="icon-xs"
            aria-label="تقليل عدد الشهور"
            onClick={() => onCustomMonthsChange(Math.max(1, customMonths - 1))}
          >
            <Minus className="size-3.5" />
          </BtnV2>

          <span className="text-sm font-bold text-text-primary">
            {customMonths} أشهر
          </span>

          <BtnV2
            type="button"
            variant="white"
            size="icon-xs"
            aria-label="زيادة عدد الشهور"
            onClick={() => onCustomMonthsChange(Math.min(24, customMonths + 1))}
          >
            <Plus className="size-3.5" />
          </BtnV2>
        </span>
      ) : (
        <span className="border-t border-border-divider pt-3">
          <span className="text-xs text-text-secondary">المبلغ</span>
          <span className="mt-0.5 block text-lg font-bold text-text-primary">
            {price === null ? "—" : `${price.toLocaleString("en-US")} ج.م`}
          </span>
        </span>
      )}
    </label>
  );
};
