import { useState } from "react";

import { BadgeCheck, Calendar, Info, ShieldCheck, Wallet } from "lucide-react";

import { RadioGroup } from "@/shared/components/ui";
import { BtnV2 } from "@/shared/components/common";

import {
  verificationActive,
  verificationMonthlyPrice,
  verificationPlans,
  verificationRequest,
  verificationStatus,
} from "../data/verification.data";
import { verificationStatusPresentation } from "../constants/verification.constants";
import { SectionCard } from "./section-card";
import { VerificationPlanCard } from "./verification-plan-card";

const formatPrice = (value: number) => `${value.toLocaleString("en-US")} ج.م`;

export const VerificationStatusCard = () => {
  const [selectedPlan, setSelectedPlan] = useState("one-month");
  const [customMonths, setCustomMonths] = useState(6);

  const presentation = verificationStatusPresentation[verificationStatus];
  const plan = verificationPlans.find((item) => item.key === selectedPlan);
  const months = plan?.months ?? customMonths;
  const total = months * verificationMonthlyPrice;

  const durationLabel =
    plan?.key === "custom"
      ? `${customMonths} شهور`
      : `${plan?.label} (${months} ${months === 1 ? "شهر" : "شهور"})`;

  if (verificationStatus === "under-review") {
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
            <p className="flex items-center gap-1.5 text-xs text-text-muted">
              <Calendar className="size-4" />
              تاريخ تقديم الطلب
            </p>

            <p className="mt-1.5 text-base font-bold text-text-primary">
              {verificationRequest.submittedDate}
            </p>

            <p className="mt-0.5 text-[11px] text-text-muted">
              {verificationRequest.submittedDateShort}
            </p>
          </div>

          <div>
            <p className="flex items-center gap-1.5 text-xs text-text-muted">
              <Wallet className="size-4" />
              سعر التوثيق الشهري
            </p>

            <p className="mt-1.5 text-base font-bold text-text-primary">
              {formatPrice(verificationMonthlyPrice)}{" "}
              <span className="text-xs font-medium text-text-muted">
                / شهريًا
              </span>
            </p>

            <p className="mt-0.5 text-[11px] text-text-muted">
              شامل الضريبة والاعتماد الرسمي
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-text-muted">
          <p className="flex items-center gap-1.5">
            <Info className="size-4" />
            سيتم تحديث حالة التوثيق بعد مراجعة الطلب.
          </p>

          <span className="font-mono">
            SEC-ID: #{verificationRequest.securityId}
          </span>
        </div>
      </SectionCard>
    );
  }

  if (verificationStatus === "verified") {
    return (
      <SectionCard
        icon={BadgeCheck}
        title="حالة التوثيق"
        badge={presentation.label}
        badgeClassName={presentation.badgeClassName}
      >
        <div className="grid gap-4 rounded-xl bg-background p-4 sm:grid-cols-3">
          <div>
            <p className="flex items-center gap-1.5 text-xs text-text-muted">
              <Calendar className="size-4" />
              تاريخ بداية التوثيق
            </p>

            <p className="mt-1.5 text-base font-bold text-text-primary">
              {verificationActive.startDate}
            </p>
          </div>

          <div>
            <p className="flex items-center gap-1.5 text-xs text-text-muted">
              <Calendar className="size-4" />
              تاريخ نهاية التوثيق
            </p>

            <p className="mt-1.5 text-base font-bold text-text-primary">
              {verificationActive.endDate}
            </p>
          </div>

          <div>
            <p className="flex items-center gap-1.5 text-xs text-text-muted">
              <Wallet className="size-4" />
              المبلغ المدفوع
            </p>

            <p className="mt-1.5 text-base font-bold text-text-primary">
              {formatPrice(verificationActive.paidAmount)}
            </p>
          </div>
        </div>
      </SectionCard>
    );
  }

  return (
    <SectionCard
      icon={BadgeCheck}
      title="حالة التوثيق"
      description="يمكنك تقديم طلب لتوثيق معرضك على BaytFolio وتحديد المدة المناسبة لحسابك."
      badge={presentation.label}
      badgeClassName={presentation.badgeClassName}
    >
      <div>
        <h3 className="text-sm font-bold text-text-primary">
          تحديد مدة التوثيق المطلوبة
        </h3>

        <RadioGroup
          value={selectedPlan}
          onValueChange={setSelectedPlan}
          className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          {verificationPlans.map((item) => (
            <VerificationPlanCard
              key={item.key}
              plan={item}
              selected={selectedPlan === item.key}
              customMonths={customMonths}
              onCustomMonthsChange={setCustomMonths}
            />
          ))}
        </RadioGroup>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-background p-4">
        <BtnV2>
          <ShieldCheck className="size-4" />
          طلب توثيق الحساب
        </BtnV2>

        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="text-xs text-text-muted">سعر التوثيق الشهري</p>

            <p className="mt-0.5 text-base font-bold text-text-primary">
              {formatPrice(verificationMonthlyPrice)}{" "}
              <span className="text-xs font-medium text-text-muted">
                / شهريًا
              </span>
            </p>

            <p className="text-[11px] text-text-muted">
              شامل الضريبة والاعتماد
            </p>
          </div>

          <div>
            <p className="text-xs text-text-muted">المدة المحددة</p>

            <p className="mt-0.5 text-base font-bold text-text-primary">
              {durationLabel}
            </p>

            <p className="text-[11px] text-text-muted">
              {months} × {formatPrice(verificationMonthlyPrice)}
            </p>
          </div>

          <div>
            <p className="text-xs text-text-muted">إجمالي تكلفة التوثيق</p>

            <p className="mt-0.5 text-xl font-bold text-text-primary">
              {formatPrice(total)}
            </p>

            <p className="text-[11px] text-text-muted">
              المبلغ الإجمالي المستحق
            </p>
          </div>
        </div>
      </div>

      <p className="flex items-center gap-1.5 text-xs text-text-muted">
        <Info className="size-4" />
        بمجرد تقديم الطلب يتم مراجعته من قبل إدارة بيت فويليو خلال 24–48 ساعة
        عمل.
      </p>
    </SectionCard>
  );
};
