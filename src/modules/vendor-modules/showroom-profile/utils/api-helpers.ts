
export type Rec = Record<string, unknown>;
export const rec = (v: unknown): Rec =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Rec) : {};
export const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
export const text = (v: unknown) =>
  typeof v === "string" && v.trim() ? v : "";
export const num = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v)
    ? v
    : typeof v === "string" && v.trim() && Number.isFinite(Number(v))
      ? Number(v)
      : null;
export const pick = (source: Rec, keys: string[]) => {
  for (const key of keys) if (source[key] != null) return source[key];
  return undefined;
};
export const dash = (v: string) => v || "—";
export const formatDate = (v: unknown) => {
  const raw = text(v);
  if (!raw) return "—";
  const date = new Date(raw.replace(" ", "T"));
  if (Number.isNaN(date.getTime())) return raw;
  return new Intl.DateTimeFormat("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};
