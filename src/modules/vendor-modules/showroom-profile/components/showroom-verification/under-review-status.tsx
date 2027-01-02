import { SectionCard } from "../../atoms/section-card";

import { BadgeCheck, Calendar, Info, Wallet } from "lucide-react";

import type { ShowroomVerification } from "../../types/showroom-profile.types";

interface UnderReviewStatusProps {
  verification: ShowroomVerification;
}
import { verificationStatusPresentation } from "../../constants/verification.constants";

const formatPrice = (value: number | null) =>
  value === null ? "—" : `${value.toLocaleString("en-US")} ج.م`;

export const UnderReviewStatus = ({ verification }: UnderReviewStatusProps) => {
  const presentation = verificationStatusPresentation["under-review"];

  return (
    <SectionCard
      icon={BadgeCheck}
      title="حالة التوثيق"
      description="تم إرسال طلب التوثيق وهو حاليًا قيد المراجعة."
      badge={presentation.label}
      badgeClassName={presentation.badgeClassName}
    >
      <div className="grid gap-4 rounded-xl bg-background p-4 sm:grid-cols-2">
        <div>
          <p className="flex items-center gap-1.5 text-xs text-text-secondary">
            <Calendar className="size-4" />
            تاريخ تقديم الطلب
          </p>
          <p className="my-2 text-xl font-extrabold text-text-primary">
            {verification.submittedDate}
          </p>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-xs text-text-secondary">
            <Wallet className="size-4" />
            سعر التوثيق الشهري
          </p>
          <p className="my-2 text-xl font-extrabold text-text-primary">
            {formatPrice(verification.monthlyPrice)}{" "}
            <span className="text-xs font-medium text-text-secondary">
              / شهريًا
            </span>
          </p>
          <p className="text-[11px] text-text-secondary">
            شامل الضريبة والاعتماد الرسمي
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-text-secondary">
        <p className="flex items-center gap-1.5">
          <Info className="size-4 min-w-4" />
          سيتم تحديث حالة التوثيق بعد مراجعة الطلب.
        </p>
        <span className="font-mono">SEC-ID: #{verification.securityId}</span>
      </div>
    </SectionCard>
  );
};
