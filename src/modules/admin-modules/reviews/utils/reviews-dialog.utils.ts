import type { Review, ReviewDetails } from "../types/reviews.types";

export interface ReviewDialogMeta {
  reviewCode: string;
  userCode: string;
  sku: string;
  targetType: string;
  targetTitle: string;
  targetImage: string;
  showroom: string;
  showroomInitials: string;
  comment: string;
  positivePercent: number;
  sentimentLabel: string;
  phone: string;
  email: string;
  noteText: string;
  formattedDate: string;
}

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length > 1) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase() || "—";
};

export const getReviewDialogMeta = (
  review: Review,
  details?: ReviewDetails,
): ReviewDialogMeta => {
  const showroom = details?.showroom ?? review.item;
  return {
    reviewCode: details?.reviewRef ?? "—",
    userCode: details?.userRef ?? "—",
    sku: details?.sku ?? "—",
    targetType: details?.targetType ?? "—",
    targetTitle: details?.targetName ?? review.category,
    targetImage: details?.targetImage ?? "",
    showroom,
    showroomInitials: getInitials(showroom),
    comment: details?.comment ?? review.comment,
    positivePercent:
      details?.positivePercent ?? Math.round((review.rating / 5) * 100),
    sentimentLabel: details?.sentimentLabel ?? "",
    phone: details?.phone ?? "—",
    email: details?.email ?? "—",
    noteText: details?.noteText ?? "",
    formattedDate: details?.createdAtFormatted ?? review.date,
  };
};
