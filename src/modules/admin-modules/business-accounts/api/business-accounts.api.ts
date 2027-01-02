import { httpClient } from "@/shared/api/http-client";
import type {
  BusinessAccount,
  UsageLimitData,
} from "../types/business-accounts.types";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec => (v && typeof v === "object" ? (v as Rec) : {});
const text = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) ? v : 0;

export interface CommercialAccount extends BusinessAccount {
  maxRooms: number;
  maxPackages: number;
  adminLimits: UsageLimitData[];
  vendorLimits: UsageLimitData[];
}

export interface CommercialAccountsResult {
  items: CommercialAccount[];
  total: number;
  contractStatuses: { value: number; label: string }[];
}

const limit = (
  key: UsageLimitData["key"],
  title: string,
  usage: Rec,
  remainingUnit: string,
): UsageLimitData => {
  const used = num(usage.used);
  const total = num(usage.max);
  return {
    key,
    title,
    used,
    total,
    remaining: `${Math.max(total - used, 0)} ${remainingUnit}`,
  };
};

const absentLimit = (
  key: UsageLimitData["key"],
  title: string,
): UsageLimitData => ({
  key,
  title,
  used: null,
  total: null,
  remaining: "—",
});

const mapAccount = (raw: unknown): CommercialAccount => {
  const item = rec(raw);
  const contract = rec(item.activeContract);
  const contractStatus = rec(contract.status);
  const verification = rec(item.verification);
  const verificationStatus = rec(verification.status);
  const usage = rec(item.usage);
  const name = text(item.name) || "—";
  const contractNumber = text(contract.contractNumber) || "—";
  const statusLabel = text(contractStatus.label) || "—";
  const rooms = rec(usage.rooms);
  const packages = rec(usage.packages);
  return {
    id: num(item.id),
    reference: contractNumber,
    name,
    avatarLetter: name.trim().charAt(0) || "—",
    statusLabel,
    verified: num(verificationStatus.value) === 1,
    plan: {
      name: `العقد ${contractNumber}`,
      nameEn: statusLabel,
      previewNameEn: statusLabel,
      validUntil: text(contract.endAt) || "—",
      renewal:
        contract.daysRemaining === undefined || contract.daysRemaining === null
          ? "—"
          : `متبقي ${num(contract.daysRemaining)} يوم`,
    },
    maxRooms: num(contract.maxRooms),
    maxPackages: num(contract.maxPackages),
    adminLimits: [
      limit("rooms", "الغرف المنشورة", rooms, "غرف متاحة"),
      limit("packages", "باقات التجهيز", packages, "باقات متاحة"),
      absentLimit("team", "أعضاء الفريق الإداري"),
      absentLimit("storage", "مساحة التخزين"),
    ],
    vendorLimits: [
      limit("rooms", "الغرف المعروضة", rooms, "غرف متاحة"),
      limit("packages", "باقات الغرف المتاحة", packages, "باقات متاحة"),
      absentLimit("team", "حسابات فريق المعرض"),
      absentLimit("storage", "مساحة الكتالوجات والصور"),
    ],
  };
};

export const fetchCommercialAccounts = async (query: {
  search: string;
  contractStatus: string;
  limitStatus: string;
  page: number;
  perPage?: number;
}): Promise<CommercialAccountsResult> => {
  const params: Record<string, string | number> = {
    page: query.page,
    perPage: query.perPage ?? 10,
  };
  if (query.search.trim()) params.search = query.search.trim();
  if (query.contractStatus && query.contractStatus !== "all")
    params.contractStatus = Number(query.contractStatus);
  if (query.limitStatus && query.limitStatus !== "all")
    params.limitStatus = query.limitStatus;
  const { data } = await httpClient.get("/v1/admin/commercial-accounts", {
    params,
  });
  const payload = rec(rec(data).data);
  const pagination = rec(payload.pagination);
  const filters = rec(payload.filters);
  return {
    items: Array.isArray(payload.items) ? payload.items.map(mapAccount) : [],
    total: num(pagination.total),
    contractStatuses: Array.isArray(filters.contractStatuses)
      ? filters.contractStatuses.map((entry) => {
          const status = rec(entry);
          return {
            value: num(status.value),
            label: text(status.label) || "—",
          };
        })
      : [],
  };
};

export const updateCommercialAccountLimits = async (
  id: number,
  limits: { maxRooms: number; maxPackages: number },
): Promise<void> => {
  await httpClient.patch(`/v1/admin/commercial-accounts/${id}/limits`, limits);
};
