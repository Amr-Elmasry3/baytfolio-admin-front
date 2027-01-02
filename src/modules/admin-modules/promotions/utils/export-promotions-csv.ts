import type { Promotion, PromotionRequest } from "../types/promotions.types";

const downloadCsv = (filename: string, rows: (string | number)[][]) => {
  const csvContent = rows
    .map((row) =>
      row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","),
    )
    .join("\r\n");
  const blob = new Blob(["\uFEFF", csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

export const exportPromotionsCsv = (promotions: Promotion[]) => {
  downloadCsv("baytfolio-promotions.csv", [
    [
      "نوع الترويج",
      "المحتوى / الإعلان",
      "كود المحتوى",
      "المعرض",
      "تاريخ البدء",
      "تاريخ النهاية",
      "الوقت المتبقي",
      "سعر اليوم",
      "إجمالي القيمة",
      "الحالة",
    ],
    ...promotions.map((promotion) => [
      promotion.type,
      promotion.content.title,
      promotion.content.code,
      promotion.showroom,
      promotion.startDate,
      promotion.endDate,
      promotion.remaining,
      promotion.dailyPrice,
      promotion.totalValue,
      promotion.status,
    ]),
  ]);
};

export const exportPromotionRequestsCsv = (requests: PromotionRequest[]) => {
  downloadCsv("baytfolio-promotion-requests.csv", [
    [
      "كود الطلب",
      "نوع الترويج",
      "المحتوى / الإعلان",
      "كود المحتوى",
      "المعرض",
      "كود المعرض",
      "المدة",
      "سعر اليوم",
      "إجمالي الطلب",
      "تاريخ الطلب",
      "الحالة",
    ],
    ...requests.map((request) => [
      request.requestCode,
      request.type,
      request.content.title,
      request.content.code,
      request.showroom,
      request.showroomCode,
      request.durationLabel,
      request.dailyPrice,
      request.totalValue,
      request.requestDate,
      request.status,
    ]),
  ]);
};
