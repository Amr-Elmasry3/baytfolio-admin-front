import { useEffect, useState } from "react";
import {
  fetchPromotionPricing,
  type PromotionPricingResult,
} from "../../api/promotions.api";
import { isApiConfigured } from "../../hooks/use-promotions";
import { PromotionsPricingCard } from "./promotions-pricing-card";
import { PromotionsProtectionCard } from "./promotions-protection-card";
import { PromotionsRulesCard } from "./promotions-rules-card";

export const PromotionsPricing = () => {
  const [pricing, setPricing] = useState<PromotionPricingResult | null>(null);
  useEffect(() => {
    if (!isApiConfigured) return;
    let cancelled = false;
    fetchPromotionPricing()
      .then((data) => {
        if (!cancelled) setPricing(data);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);
  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <PromotionsPricingCard pricing={pricing} />

      <div className="space-y-4">
        <PromotionsProtectionCard pricing={pricing} />

        <PromotionsRulesCard pricing={pricing} />
      </div>
    </div>
  );
};
