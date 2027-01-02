import type {
  Promotion,
  PromotionRequest,
  PromotionStatus,
  PromotionType,
} from "../types/promotions.types";

type Rec = Record<string, unknown>;
export const rec = (v: unknown): Rec =>
  v && typeof v === "object" ? (v as Rec) : {};
export const text = (v: unknown) => (typeof v === "string" ? v : "");
export const num = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) ? v : 0;
export const money = (v: unknown) =>
  typeof v === "number" ? v : Number(text(v).replace(/[^0-9.]/g, "")) || 0;

// Live-tested 2027-01-02: 2 active, 3 expired, 4 rejected (reason
// required); sending 1 approves and lands on 2. Pending requests are
// the requests list; its items were empty live.
export const STATUS_BY_VALUE: Record<number, PromotionStatus> = {
  1: "بانتظار المراجعة",
  2: "نشط",
  3: "منتهي",
  4: "مرفوض",
};
export const VALUE_BY_KEY: Record<string, number> = {
  pending: 1,
  active: 2,
  expired: 3,
  rejected: 4,
};

const typeOf = (v: unknown): PromotionType => {
  const t = text(v).toLowerCase();
  if (t.includes("banner")) return "Banner";
  if (t.includes("package") || t.includes("باقة")) return "باقة";
  return "غرفة";
};

const mapContent = (item: Rec) => {
  const content = rec(item.content);
  const target = rec(item.targetEntity);
  return {
    title: text(content.name) || text(target.name) || "—",
    code: text(content.code) || text(target.sku) || "—",
    image: text(content.image) || text(target.image),
  };
};

export const mapPromotion = (raw: unknown): Promotion => {
  const item = rec(raw);
  const status = rec(item.status);
  return {
    id: num(item.id),
    type: typeOf(item.type),
    content: mapContent(item),
    showroom: text(item.showroom) || text(rec(item.showroom).name) || "—",
    startDate: text(item.startsAt) || text(item.startDate) || "—",
    endDate: text(item.endsAt) || text(item.endDate) || "—",
    remaining: text(item.remainingDays) || text(item.remaining) || "—",
    dailyPrice: money(item.dailyPrice),
    totalValue: money(item.totalAmount ?? item.totalValue),
    status: STATUS_BY_VALUE[num(status.value)] ?? "نشط",
    statusValue: num(status.value),
  };
};

export const mapRequest = (raw: unknown): PromotionRequest => {
  const item = rec(raw);
  const status = rec(item.status);
  const showroom = rec(item.showroom);
  const pricing = rec(item.pricing);
  const content = mapContent(item);
  const duration = text(item.duration) || text(pricing.duration);
  return {
    id: num(item.id),
    requestCode: text(item.refCode) || text(item.requestCode) || "—",
    type: typeOf(item.type ?? rec(item.targetEntity).type),
    content,
    targetTitle: content.title,
    showroom: text(item.showroom) || text(showroom.name) || "—",
    showroomCode: text(showroom.code) || "—",
    categoryPath:
      text(item.categoryPath) || text(rec(item.targetEntity).sku) || "—",
    durationDays: num(item.durationDays) || money(duration),
    durationLabel: duration || "—",
    dailyPrice: money(item.dailyPrice ?? pricing.dailyPrice),
    totalValue: money(item.totalAmount ?? pricing.totalAmount),
    requestDate: text(item.requestDate).split(" - ")[0] || "—",
    requestedAt: text(item.requestDate) || "—",
    status: STATUS_BY_VALUE[num(status.value)] ?? "بانتظار المراجعة",
    statusValue: num(status.value),
    targetTypeLabel: text(rec(item.targetEntity).typeLabel),
    ruleText: text(rec(item.operationalRule).text),
  };
};

export interface PromotionPricingResult {
  roomPrice: number;
  packagePrice: number;
  bannerPrice: number;
  lastUpdated: string;
  protectionTitle: string;
  protectionBadge: string;
  protectionText: string;
  exampleTitle: string;
  exampleText: string;
  channelsTitle: string;
  channelsBadge: string;
  channelsNote: string;
  channelItems: { title: string; description: string }[];
  descriptions: Record<string, string>;
}

export const mapPricing = (raw: unknown): PromotionPricingResult => {
  const d = rec(raw);
  const protection = rec(d.protectionRule);
  const example = rec(protection.example);
  const channels = rec(d.channels);
  const prices: Record<string, number> = {};
  const descriptions: Record<string, string> = {};
  if (Array.isArray(d.types)) {
    d.types.forEach((raw) => {
      const item = rec(raw);
      prices[text(item.placement)] = money(item.dailyPrice);
      descriptions[text(item.placement)] = text(item.description);
    });
  }
  return {
    roomPrice: prices.room ?? 0,
    packagePrice: prices.package ?? 0,
    bannerPrice: prices.banner ?? 0,
    lastUpdated: text(d.lastUpdated),
    protectionTitle: text(protection.title),
    protectionBadge: text(protection.badge),
    protectionText: text(protection.description),
    exampleTitle: text(example.title),
    exampleText: text(example.text),
    channelsTitle: text(channels.title),
    channelsBadge: text(channels.badge),
    channelsNote: text(channels.note),
    channelItems: Array.isArray(channels.items)
      ? channels.items.map((raw) => ({
          title: text(rec(raw).title),
          description: text(rec(raw).description),
        }))
      : [],
    descriptions,
  };
};
