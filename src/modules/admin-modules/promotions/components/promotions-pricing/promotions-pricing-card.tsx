import { useEffect } from "react";
import { Loader2, Megaphone, Save } from "lucide-react";
import { toast } from "sonner";
import { parseApiError } from "@/shared/api/api-error";
import {
  updatePromotionPricing,
  type PromotionPricingResult,
} from "../../api/promotions.api";
import { isApiConfigured } from "../../hooks/use-promotions";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui";
import { BtnV2 } from "@/shared/components/common";

import { promotionPricingDescriptionKeys } from "../../constants/promotions.constants";
import { promotionsPricingData } from "../../data/promotions-pricing.data";
import {
  promotionsPricingFieldNames,
  promotionsPricingSchema,
  type PromotionsPricingFormInput,
  type PromotionsPricingFormValues,
} from "../../schemas/promotions-pricing.schema";

import { PromotionsPricingRow } from "./promotions-pricing-row";

type Props = { pricing?: PromotionPricingResult | null };

export const PromotionsPricingCard = ({ pricing }: Props) => {
  const defaultValues: PromotionsPricingFormInput = {
    roomDailyPrice: 0,
    packageDailyPrice: 0,
    bannerDailyPrice: 0,
  };

  promotionsPricingData.forEach((item) => {
    defaultValues[promotionsPricingFieldNames[item.type]] = item.price;
  });

  const form = useForm<
    PromotionsPricingFormInput,
    unknown,
    PromotionsPricingFormValues
  >({
    resolver: zodResolver(promotionsPricingSchema),
    defaultValues,
  });

  useEffect(() => {
    if (!pricing) return;
    form.reset({
      roomDailyPrice: pricing.roomPrice,
      packageDailyPrice: pricing.packagePrice,
      bannerDailyPrice: pricing.bannerPrice,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pricing]);

  const onSubmit = async (values: PromotionsPricingFormValues) => {
    if (!isApiConfigured) {
      toast.info("حفظ الأسعار غير متاح حاليًا");
      return;
    }
    try {
      await updatePromotionPricing({
        roomPrice: values.roomDailyPrice,
        packagePrice: values.packageDailyPrice,
        bannerPrice: values.bannerDailyPrice,
      });
      form.reset(values);
      toast.success("تم حفظ أسعار الترويج بنجاح");
    } catch (error) {
      toast.error(parseApiError(error).message);
    }
  };

  const { isDirty, isSubmitting } = form.formState;
  const SaveButtonIcon = isSubmitting ? Loader2 : Save;
  return (
    <Card className="gap-0 rounded-xl py-0 shadow-none">
      <CardHeader className="border-b border-border/60 p-5">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
            <Megaphone className="size-4" />
          </span>

          <CardTitle className="text-base font-bold text-primary">
            أسعار الترويج
          </CardTitle>
        </div>

        <CardDescription className="text-xs leading-5">
          تحديد التعرفة اليومية المعتمدة لكل نوع من أنواع الخدمات الترويجية في
          Baytfolio.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3 p-5">
        <form
          id={"promotions-pricing-form"}
          className="space-y-3"
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
        >
          {promotionsPricingData.map((item) => (
            <PromotionsPricingRow
              key={item.type}
              item={{
                ...item,
                description:
                  pricing?.descriptions[
                    promotionPricingDescriptionKeys[item.type]
                  ] || item.description,
              }}
              fieldName={promotionsPricingFieldNames[item.type]}
              control={form.control}
            />
          ))}
        </form>
      </CardContent>

      <CardFooter className="flex-wrap items-center justify-between gap-3 border-t border-border/60 p-5">
        <p className="text-[10px] leading-5 text-text-secondary">
          {pricing?.lastUpdated || "آخر تحديث للأسعار: —"}
        </p>

        <BtnV2
          type="submit"
          form={"promotions-pricing-form"}
          size="lg"
          disabled={!isDirty || isSubmitting}
          className={`gap-1.5 ${isDirty ? "opacity-100" : "opacity-50"}`}
        >
          <SaveButtonIcon
            aria-hidden="true"
            className={`size-4 ${isSubmitting ? "animate-spin" : ""}`}
          />
          {isSubmitting ? "جاري حفظ التعديلات..." : "حفظ الأسعار"}
        </BtnV2>
      </CardFooter>
    </Card>
  );
};
