import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui";

import { ShieldCheck } from "lucide-react";

import type { PromotionPricingResult } from "../../api/promotions.api";

interface Props {
  pricing?: PromotionPricingResult | null;
}

export const PromotionsProtectionCard = ({ pricing }: Props) => {
  return (
    <Card className="gap-0 rounded-xl py-0 shadow-none">
      <CardHeader className="p-5 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-accent" />

            <CardTitle className="text-sm font-bold text-primary">
              {pricing?.protectionTitle ||
                "قاعدة ثبات الأسعار التشغيلية (Pricing Protection Rule)"}
            </CardTitle>
          </div>

          <Badge
            variant="outline"
            className="border-transparent bg-status-active-bg px-2 py-0.5 text-[10px] font-medium text-status-active-fg"
          >
            {pricing?.protectionBadge || "ضمان الاستقرار الحالي"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 p-5 pt-0">
        <p className="text-[11px] leading-6 text-text-secondary">
          {pricing?.protectionText ||
            "تُطبَّق الأسعار المحددة هنا على الترويجات الجديدة لحظة إنشائها أو اعتمادها فقط، ولا يؤثر أي تعديل مستقبلي للأسعار على أي ترويجات نشطة أو سابقة."}
        </p>

        <div className="rounded-lg border border-border bg-background/60 p-3">
          <p className="text-xs font-semibold text-primary">
            {pricing?.exampleTitle || "مثال توضيحي مبسط:"}
          </p>

          <p className="mt-1 text-[11px] leading-6 text-text-secondary">
            {pricing?.exampleText ||
              "ترويج بدأ بسعر 200 ج.م لليوم لمدة 10 أيام بإجمالي 2,000 ج.م، تظل قيمته ثابتة دون أي زيادة."}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
