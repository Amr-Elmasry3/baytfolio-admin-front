import type { ShowroomDetails } from "../types/showroom-details";
import type {
  ContractStatus,
  Showroom,
  ShowroomStatus,
} from "../types/showroom";

type RecordValue = Record<string, unknown>;

export const record = (value: unknown): RecordValue =>
  value && typeof value === "object" ? (value as RecordValue) : {};

const text = (value: unknown) =>
  typeof value === "string" && value.trim() ? value : "";
const num = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : 0;

const statusMap: Record<number, ShowroomStatus> = {
  0: "draft",
  1: "active",
  2: "pending",
  3: "suspended",
};

const contractStatus = (
  value: number,
  isExpiringSoon: boolean,
): ContractStatus =>
  value === 1 ? (isExpiringSoon ? "expiring" : "active") : "expired";

export const mapShowroom = (raw: unknown): Showroom => {
  const item = record(raw);
  const businessType = record(item.businessType);
  const contact = record(item.contactPerson);
  const status = record(item.status);
  const contract = record(item.contract);
  const contractState = record(contract.status);
  const rooms = record(item.roomsQuota);
  const packages = record(item.packagesQuota);
  const statusValue = num(status.value);

  return {
    id: String(item.id ?? ""),
    name: text(item.name) || "—",
    reference: text(item.slug) || String(item.id ?? "—"),
    activity: "showroom",
    activityLabel: text(businessType.name) || undefined,
    managerName: text(contact.name) || "—",
    managerPhone: text(contact.phone) || "—",
    status: statusMap[statusValue] ?? "pending",
    statusLabel: text(status.label) || undefined,
    isVerified: item.isVerified === true,
    contractStatus: contractStatus(
      num(contractState.value),
      contract.isExpiringSoon === true,
    ),
    contractStatusLabel:
      contract.isExpiringSoon === true
        ? "قارب على الانتهاء"
        : text(contractState.label) || undefined,
    rooms: { used: num(rooms.used), total: num(rooms.max) },
    packages: { used: num(packages.used), total: num(packages.max) },
    contractEndDate: text(contract.endAt),
  };
};

export const mapShowroomDetails = (raw: unknown): ShowroomDetails => {
  const item = record(raw);
  const businessType = record(item.businessType);
  const vendor = record(item.vendorAccount);
  const status = record(item.status);
  const content = record(item.content);
  const rooms = record(content.rooms);
  const packages = record(content.packages);
  const contract = record(item.activeContract);
  const contractState = record(contract.status);
  const verification = record(item.activeVerification);
  const verificationState = record(verification.status);
  const verificationValue = num(verificationState.value);
  const statusValue = num(status.value);

  return {
    id: String(item.id ?? ""),
    name: text(item.name) || "—",
    reference: text(item.slug) || String(item.id ?? "—"),
    activity: "showroom",
    activityLabel: text(businessType.name) || undefined,
    managerName: text(vendor.name) || "—",
    managerPhone: text(item.phone) || text(vendor.phone) || "—",
    status: statusMap[statusValue] ?? "pending",
    statusLabel: text(status.label) || undefined,
    isVerified: verificationValue === 1,
    contractStatus: contractStatus(num(contractState.value), false),
    contractStatusLabel: text(contractState.label) || undefined,
    rooms: { used: num(rooms.used), total: num(rooms.max) },
    packages: { used: num(packages.used), total: num(packages.max) },
    contractEndDate: text(contract.endAt),
    email: text(vendor.email) || "—",
    description: text(item.bio) || "—",
    contract: {
      number: text(contract.contractNumber) || "—",
      startDate: text(contract.startedAt),
      endDate: text(contract.endAt),
      basePrice: num(contract.amount),
      currency: "ج.م",
    },
    promotion: {
      status:
        verificationValue === 1
          ? "active"
          : verificationValue === 0
            ? "scheduled"
            : "inactive",
      startDate: text(verification.startAt),
      endDate: text(verification.endAt),
      durationMonths: num(verification.month),
      notes: text(verificationState.label),
    },
    owner: {
      name: text(vendor.name) || "—",
      email: text(vendor.email) || "—",
      accountEmail: text(vendor.email) || "—",
    },
  };
};
