export interface ReviewUser {
  name: string;
  username: string;
  initial: string;
}

export type ReviewStatus = "بانتظار المراجعة" | "منشور" | "مرفوض" | "مخفي";

export interface Review {
  id: number;
  user: ReviewUser;
  rating: number;
  category: string;
  item: string;
  supplier: string;
  comment: string;
  status: ReviewStatus;
  statusValue: number;
  date: string;
}

export interface ReviewDetails {
  id: number;
  reviewRef: string;
  createdAtFormatted: string;
  status: ReviewStatus;
  statusValue: number;
  customerName: string;
  userRef: string;
  initials: string;
  phone: string;
  email: string;
  rating: number;
  sentimentLabel: string;
  positivePercent: number;
  targetType: string;
  targetName: string;
  sku: string;
  targetImage: string;
  showroom: string;
  comment: string;
  noteText: string;
}
