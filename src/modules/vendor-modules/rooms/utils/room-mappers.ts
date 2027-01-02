import type {
  RoomComponentItem,
  RoomImage,
  RoomListItem,
} from "../types/rooms.types";

type Rec = Record<string, unknown>;
export const rec = (v: unknown): Rec =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Rec) : {};
export const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
export const text = (v: unknown) =>
  typeof v === "string" && v ? v : typeof v === "number" ? String(v) : "";
export const num = (v: unknown) => {
  const n = typeof v === "string" ? Number(v) : v;
  return typeof n === "number" && Number.isFinite(n) ? n : null;
};
export const pick = (o: Rec, keys: string[]) => {
  for (const k of keys) if (o[k] !== undefined && o[k] !== null) return o[k];
  return undefined;
};
export const payload = (data: unknown) => rec(rec(data).data ?? data);
export const itemsOf = (p: Rec) => list(p.items ?? p.rooms ?? p.data).map(rec);
const imageUrl = (v: unknown): string => {
  if (typeof v === "string") return v;
  const o = rec(v);
  return text(pick(o, ["url", "image", "path", "src"]));
};
export const roomImage = (v: unknown, i: number): RoomImage => {
  const o = rec(v);
  return {
    id: text(o.id) || `image-${i}`,
    image: imageUrl(v),
    caption: text(pick(o, ["caption", "alt", "name"])) || "صورة الغرفة",
    isCover: Boolean(pick(o, ["isPrimary", "is_primary", "primary"])),
  };
};
export const component = (v: unknown, i: number): RoomComponentItem => {
  const o = rec(v);
  const attrs = list(o.attributes).map((a) => {
    const r = rec(a);
    return [text(r.name), text(r.value), text(r.unit)]
      .filter(Boolean)
      .join(": ")
      .replace(/: ([^:]*)$/, " $1");
  });
  return {
    id: text(o.id) || `component-${i}`,
    name: text(o.name) || "—",
    quantity: num(o.quantity) ?? 1,
    description: text(o.description),
    attributes: attrs.filter(Boolean),
    rawAttributes: list(o.attributes).map((a) => {
      const r = rec(a);
      return { name: text(r.name), value: text(r.value), unit: text(r.unit) };
    }),
  };
};
export const mapRoom = (o: Rec): RoomListItem => {
  const images = list(o.images);
  const primary =
    images.find((i) => pick(rec(i), ["isPrimary", "is_primary"])) ?? images[0];
  const category = rec(o.category);
  const rawStatus = pick(o, ["status", "publishStatus", "isPublished"]);
  const status =
    num(rawStatus) ??
    num(rec(rawStatus).value) ??
    (rawStatus === true ||
    /published|منشور/i.test(text(rec(rawStatus).label ?? rawStatus))
      ? 1
      : null);
  const availability = num(
    pick(o, ["availabilityStatus", "availability_status", "availability"]),
  );
  const price = num(o.price);
  return {
    id: text(o.id),
    name: text(o.name) || "—",
    code: text(pick(o, ["sku", "code"])) || "—",
    image:
      imageUrl(pick(o, ["primaryImage", "image", "coverImage"])) ||
      imageUrl(primary),
    category: text(category.name) || text(o.categoryName) || "—",
    subcategory:
      text(pick(o, ["subcategoryName", "subCategoryName"])) || undefined,
    price: price === null ? "—" : price.toLocaleString("en-US"),
    availability: availability === 0 ? "unavailable" : "available",
    status: status === 1 ? "published" : "unpublished",
    updatedAt: text(pick(o, ["updatedAt", "updated_at"])) || "—",
  };
};
