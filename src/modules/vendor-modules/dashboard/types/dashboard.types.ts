export type DashboardStatKey =
  | "publishedRooms"
  | "publishedPackages"
  | "activeCampaigns"
  | "pendingCampaigns";
export interface DashboardStat {
  key: DashboardStatKey;
  label: string;
  value: string;
  caption: string;
}
export type ContentStatusGroupKey = "rooms" | "packages";
export interface ContentStatusGroup {
  key: ContentStatusGroupKey;
  label: string;
  unit: string;
  total: number | null;
  published: number | null;
  unpublished: number | null;
}
export interface UsageLimit {
  key: string;
  label: string;
  used: number | null;
  total: number | null;
  unit: string;
}
export interface DashboardReview {
  id: number;
  product: string;
  rating: number;
  timeAgo: string;
  text: string;
  customer: string;
  hasReply: boolean;
}
export interface VendorDashboard {
  stats: DashboardStat[];
  contentStatus: ContentStatusGroup[];
  usage: UsageLimit[];
  reviews: DashboardReview[];
  reviewsAverage: string;
  reviewsCount: string;
}
