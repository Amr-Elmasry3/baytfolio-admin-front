// Tolerant readers for the undocumented /v1/admin/dashboard payload:
// snake_case/camelCase variants, nested containers, string numbers.
export type RecordValue = Record<string, unknown>;

export const asRecord = (value: unknown): RecordValue | null =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as RecordValue)
    : null;

export const pick = (source: RecordValue | null, keys: string[]): unknown => {
  if (!source) return undefined;
  for (const key of keys) {
    if (source[key] !== undefined && source[key] !== null) return source[key];
  }
  return undefined;
};

export const pickRecord = (
  source: RecordValue | null,
  keys: string[],
): RecordValue | null => asRecord(pick(source, keys));

export const pickArray = (
  source: RecordValue | null,
  keys: string[],
): unknown[] | null => {
  const value = pick(source, keys);
  return Array.isArray(value) ? value : null;
};

export const toNumber = (value: unknown): number | null => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value.replace(/[,%\s]/g, ""));
    return Number.isFinite(parsed) ? parsed : null;
  }
  if (asRecord(value)) {
    return toNumber(
      pick(asRecord(value), ["value", "count", "total", "amount"]),
    );
  }
  return null;
};

export const pickNumber = (
  source: RecordValue | null,
  keys: string[],
): number | null => toNumber(pick(source, keys));

export const pickString = (
  source: RecordValue | null,
  keys: string[],
): string | null => {
  const value = pick(source, keys);
  if (typeof value === "string" && value.trim()) return value;
  if (typeof value === "number") return String(value);
  return null;
};

// The payload may nest blocks under data / statistics / overview / kpis.
export const unwrapDashboard = (payload: unknown): RecordValue | null => {
  const root = asRecord(payload);
  if (!root) return null;
  const data = pickRecord(root, ["data"]) ?? root;
  const nested = pickRecord(data, [
    "statistics",
    "stats",
    "overview",
    "kpis",
    "dashboard",
  ]);
  return nested ? { ...data, ...nested } : data;
};

export const formatCompact = (value: number): string =>
  value >= 1000
    ? `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
    : `${value}`;
