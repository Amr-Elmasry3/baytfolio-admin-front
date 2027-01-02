import {
  BedDouble,
  ClipboardList,
  Megaphone,
  Package,
  PanelsTopLeft,
  SlidersHorizontal,
} from "lucide-react";

import type {
  PromotionType,
  PromotionsTabItem,
} from "../types/promotions.types";

export const promotionTypeStyles: Record<PromotionType, string> = {
  غرفة: "bg-muted text-text-secondary",
  باقة: "bg-badge-warning-bg text-badge-warning-fg",
  Banner: "bg-badge-info-bg text-badge-info-fg",
};

export const promotionTypeIcons = {
  غرفة: BedDouble,
  باقة: Package,
  Banner: PanelsTopLeft,
} as const;

export const promotionPricingDescriptionKeys: Record<PromotionType, string> = {
  غرفة: "room",
  باقة: "package",
  Banner: "banner",
};

export const promotionStatusStyles: Record<string, string> = {
  نشط: "bg-status-active-bg text-status-active-fg",
  "بانتظار المراجعة": "bg-status-pending-bg text-status-pending-fg",
  مرفوض: "bg-status-suspended-bg text-status-suspended-fg",
  مخفي: "bg-status-deleted-bg text-status-deleted-fg",
  منتهي: "bg-status-deleted-bg text-status-deleted-fg",
};

export const promotionTypeOptions = [
  { value: "all", label: "الكل" },
  { value: "room", label: "غرفة" },
  { value: "package", label: "باقة" },
  { value: "banner", label: "Banner" },
];

export const promotionStatusOptions = [
  { value: "all", label: "كل الحالات" },
  { value: "pending", label: "بانتظار المراجعة" },
  { value: "active", label: "نشط" },
  { value: "expired", label: "منتهي" },
  { value: "rejected", label: "مرفوض" },
];

export const promotionsTabs: PromotionsTabItem[] = [
  {
    value: "current",
    label: "الترويجات الحالية",
    icon: Megaphone,
  },
  {
    value: "requests",
    label: "طلبات الترويج",
    icon: ClipboardList,
  },
  {
    value: "pricing",
    label: "الأسعار والإعدادات",
    icon: SlidersHorizontal,
  },
];
