import type { DashboardOverview } from "../types/dashboard.types";

export const dashboardMock: DashboardOverview = {
  metrics: [
    {
      id: "new-users",
      label: "مستخدمون جدد",
      value: 24800,
      trend: "up",
      changePercentage: 5.2,
      description: "↗ 5.2% نمو شهري",
      descriptionTone: "success",
    },
    {
      id: "new-showrooms",
      label: "معارض جديدة",
      value: 1240,
      trend: "up",
      changePercentage: 8.4,
      description: "↗ 8.4% نمو نشط",
      descriptionTone: "success",
    },
    {
      id: "published-rooms",
      label: "غرف منشورة",
      value: 3680,
      trend: "up",
      description: "الغرف المنشورة على المنصة",
      descriptionTone: "success",
    },
    {
      id: "published-packages",
      label: "باقات منشورة",
      value: 420,
      trend: "neutral",
      description: "→ نمو مستقر",
      descriptionTone: "muted",
    },
    {
      id: "published-reviews",
      label: "تقييمات منشورة",
      value: 7,
      trend: "up",
      changePercentage: 12,
      description: "● حملة مفعلة حاليا",
      descriptionTone: "warning",
    },
    {
      id: "started-promotions",
      label: "ترويجات بدأت",
      value: 6,
      trend: "neutral",
      description: "● يتطلب اتخاذ إجراء",
      descriptionTone: "danger",
    },
  ],
};
