import { BtnV2 } from "@/shared/components/common";

import { Download } from "lucide-react";

import { usePromotions } from "../hooks/use-promotions";
import {
  exportPromotionRequestsCsv,
  exportPromotionsCsv,
} from "../utils/export-promotions-csv";

export const PromotionsHeading = () => {
  const { tab, current, requests } = usePromotions();

  if (tab !== "pricing")
    return (
      <BtnV2
        type="button"
        variant="white"
        onClick={() =>
          tab === "requests"
            ? exportPromotionRequestsCsv(requests)
            : exportPromotionsCsv(current)
        }
      >
        <Download />
        تصدير السجل
      </BtnV2>
    );
};
