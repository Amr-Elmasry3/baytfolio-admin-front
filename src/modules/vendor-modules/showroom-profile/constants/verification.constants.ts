import type { VerificationStatus } from "../types/showroom-profile.types";

export const verificationStatusPresentation: Record<
  VerificationStatus,
  { label: string; badgeClassName: string }
> = {
  unverified: {
    label: "غير موثق",
    badgeClassName: "bg-muted text-text-secondary",
  },
  "under-review": {
    label: "قيد المراجعة",
    badgeClassName: "bg-badge-warning-bg text-badge-warning-fg",
  },
  verified: {
    label: "موثق",
    badgeClassName: "bg-success/10 text-success",
  },
};

export interface VerificationPlan {
  key: string;
  months: number | null;
  label: string;
  caption: string;
  badge?: string;
}

export const verificationPlans: VerificationPlan[] = [
  {
    key: "one-month",
    months: 1,
    label: "شهر واحد",
    caption: "1 شهر تجريبي أو دوري",
  },
  {
    key: "three-months",
    months: 3,
    label: "3 شهور",
    caption: "3 أشهر ربع سنوية",
  },
  {
    key: "full-year",
    months: 12,
    label: "سنة كاملة",
    caption: "12 شهرًا سنويًا",
    badge: "الأكثر فائدة",
  },
  { key: "custom", months: null, label: "مخصص", caption: "اختر عدد الشهور" },
];
