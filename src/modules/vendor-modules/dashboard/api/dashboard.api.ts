import { httpClient } from "@/shared/api/http-client";
import type { VendorDashboard } from "../types/dashboard.types";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Rec) : {};
const text = (v: unknown) => (typeof v === "string" && v ? v : "—");
const num = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) ? v : null;
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const show = (v: number | null) => (v === null ? "—" : String(v));
const ago = (v: unknown) => {
  const date = new Date(String(v ?? "").replace(" ", "T"));
  if (Number.isNaN(date.getTime())) return "—";
  const days = Math.floor((Date.now() - date.getTime()) / 86400000);
  if (days <= 0) return "اليوم";
  if (days === 1) return "منذ يوم";
  if (days === 2) return "منذ يومين";
  return `منذ ${days} يوم`;
};

export const fetchVendorDashboard = async (): Promise<VendorDashboard> => {
  const { data } = await httpClient.get("/v1/vendor/dashboard");
  const payload = rec(rec(data).data);
  const summary = rec(payload.summary);
  const rooms = rec(summary.rooms);
  const packages = rec(summary.packages);
  const promotions = rec(summary.promotions);
  const reviews = rec(summary.reviews);
  const quota = rec(payload.quota);
  const group = (
    key: "rooms" | "packages",
    label: string,
    unit: string,
    source: Rec,
  ) => {
    const total = num(source.total);
    const published = num(source.published);
    return {
      key,
      label,
      unit,
      total,
      published,
      unpublished:
        total === null || published === null ? null : total - published,
    };
  };
  const usage = (key: string, label: string, unit: string) => ({
    key,
    label,
    unit,
    used: num(rec(quota[key]).used),
    total: num(rec(quota[key]).max),
  });
  return {
    stats: [
      {
        key: "publishedRooms",
        label: "الغرف المنشورة",
        value: show(num(rooms.published)),
        caption: "غرفة متاحة حاليًا للعملاء",
      },
      {
        key: "publishedPackages",
        label: "الباقات المنشورة",
        value: show(num(packages.published)),
        caption: "باقات تجهيز متاحة للاستعراض",
      },
      {
        key: "activeCampaigns",
        label: "حملات ترويج نشطة",
        value: show(num(promotions.active)),
        caption: "حملات تعمل حاليًا",
      },
      {
        key: "pendingCampaigns",
        label: "حملات بانتظار الموافقة",
        value: show(num(promotions.pending)),
        caption: "بانتظار مراجعة إدارة BaytFolio",
      },
    ],
    contentStatus: [
      group("rooms", "الغرف المعمارية", "غرفة", rooms),
      group("packages", "باقات التجهيز", "باقات", packages),
    ],
    usage: [
      usage("rooms", "الغرف", "غرف"),
      usage("packages", "باقات التجهيز", "باقات"),
    ],
    reviews: list(payload.recentReviews)
      .slice(0, 2)
      .map((raw) => {
        const item = rec(raw);
        return {
          id: num(item.id) ?? 0,
          product: text(item.reviewableName),
          rating: Math.max(0, Math.min(5, Math.round(num(item.rating) ?? 0))),
          timeAgo: ago(item.createdAt),
          text: text(item.comment),
          customer: text(item.userName),
          hasReply: item.hasReply === 1 || item.hasReply === true,
        };
      }),
    reviewsAverage: show(num(reviews.averageRating)),
    reviewsCount: show(num(reviews.totalApproved)),
  };
};
