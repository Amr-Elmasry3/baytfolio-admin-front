import { httpClient } from "@/shared/api/http-client";
import type {
  Review,
  ReviewDetails,
  ReviewStatus,
} from "../types/reviews.types";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec => (v && typeof v === "object" ? (v as Rec) : {});
const text = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) ? v : 0;

// Live-tested 2027-01-02: 0 pending, 1 published, 2 rejected, 3 hidden.
export const STATUS_BY_VALUE: Record<number, ReviewStatus> = {
  0: "بانتظار المراجعة",
  1: "منشور",
  2: "مرفوض",
  3: "مخفي",
};
const VALUE_BY_KEY: Record<string, number> = {
  pending: 0,
  published: 1,
  rejected: 2,
  hidden: 3,
};

const mapReview = (raw: unknown): Review => {
  const item = rec(raw);
  const user = rec(item.user);
  const target = rec(item.target);
  const status = rec(item.status);
  const name = text(user.name) || "—";
  const ratingText = text(item.rating);
  return {
    id: num(item.id),
    user: {
      name,
      username: text(user.handle),
      initial: name.trim().charAt(0) || "—",
    },
    rating: Number.parseFloat(ratingText) || 0,
    category: text(target.name) || "—",
    item: text(item.showroom) || "—",
    supplier: text(item.showroom),
    comment: text(item.comment),
    status: STATUS_BY_VALUE[num(status.value)] ?? "بانتظار المراجعة",
    statusValue: num(status.value),
    date: text(item.date) || "—",
  };
};

export interface ReviewsListResult {
  items: Review[];
  total: number;
  lastPage: number;
  totalKpi: number | null;
  pendingKpi: number | null;
}

export const fetchReviews = async (query: {
  search: string;
  status: string;
  rating: string;
  page: number;
}): Promise<ReviewsListResult> => {
  const params: Record<string, string | number> = {
    page: query.page,
    perPage: 10,
  };
  if (query.search.trim()) params.search = query.search.trim();
  if (query.status in VALUE_BY_KEY) params.status = VALUE_BY_KEY[query.status];
  if (query.rating && query.rating !== "all")
    params.rating = Number(query.rating);
  const { data } = await httpClient.get("/v1/admin/reviews", { params });
  const payload = rec(rec(data).data);
  const pagination = rec(payload.pagination);
  const kpis = rec(payload.kpis);
  return {
    items: Array.isArray(payload.items) ? payload.items.map(mapReview) : [],
    total: num(pagination.total),
    lastPage: Math.max(num(pagination.lastPage), 1),
    totalKpi: payload.kpis ? num(kpis.total) : null,
    pendingKpi: payload.kpis ? num(kpis.pending) : null,
  };
};

export const fetchReviewDetails = async (
  id: number,
): Promise<ReviewDetails> => {
  const { data } = await httpClient.get(`/v1/admin/reviews/${id}`);
  const d = rec(rec(data).data);
  const status = rec(d.status);
  const customer = rec(d.customer);
  const rating = rec(d.rating);
  const target = rec(d.target);
  const showroom = rec(d.showroom);
  const note = rec(d.operationalNote);
  return {
    id: num(d.id),
    reviewRef: text(d.reviewRef) || "—",
    createdAtFormatted: text(d.createdAtFormatted) || "—",
    status: STATUS_BY_VALUE[num(status.value)] ?? "بانتظار المراجعة",
    statusValue: num(status.value),
    customerName: text(customer.name) || "—",
    userRef: text(customer.userRef) || "—",
    initials: text(customer.initials) || "—",
    phone: text(customer.phone) || "—",
    email: text(customer.email) || "—",
    rating: num(rating.score),
    sentimentLabel: text(rating.sentimentLabel),
    positivePercent: num(rating.percentage),
    targetType: text(target.type) || "—",
    targetName: text(target.name) || "—",
    sku: text(target.sku) || "—",
    targetImage: text(target.image),
    showroom: text(showroom.name) || "—",
    comment: text(d.comment),
    noteText: text(note.text),
  };
};

export const updateReviewStatus = async (
  id: number,
  status: number,
  rejectReason?: string,
): Promise<void> => {
  await httpClient.patch(`/v1/admin/reviews/${id}/status`, {
    status,
    ...(rejectReason ? { rejectReason } : {}),
  });
};
