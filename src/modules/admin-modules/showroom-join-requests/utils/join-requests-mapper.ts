import type {
  ShowroomJoinRequest,
  ShowroomJoinRequestStatus,
} from "../types/showroom-join-requests.types";

type RecordValue = Record<string, unknown>;
export const record = (v: unknown): RecordValue =>
  typeof v === "object" && v !== null ? (v as RecordValue) : {};
const text = (v: unknown): string => (typeof v === "string" ? v : "");
export const STATUS_BY_VALUE: Record<number, ShowroomJoinRequestStatus> = {
  0: "new",
  1: "under_review",
  2: "approved",
  3: "rejected",
  4: "contacted",
  5: "qualified",
  6: "pending_agreement",
  7: "closed",
};
export const STATUS_VALUE: Record<ShowroomJoinRequestStatus, number> = {
  new: 0,
  under_review: 1,
  approved: 2,
  rejected: 3,
  contacted: 4,
  qualified: 5,
  pending_agreement: 6,
  closed: 7,
};

const mapStatus = (value: unknown): ShowroomJoinRequestStatus => {
  const status = record(value);
  const numeric = typeof status.value === "number" ? status.value : value;
  return STATUS_BY_VALUE[Number(numeric)] ?? "new";
};

export const mapJoinRequest = (value: unknown): ShowroomJoinRequest => {
  const item = record(value);
  const businessType = record(item.businessType);
  const timeline = Array.isArray(item.timeline) ? item.timeline : [];
  const vendorAccount = record(item.vendorAccount);
  const showroom = record(item.showroom);
  const userActive = record(vendorAccount.userActive);
  return {
    id: String(item.id ?? ""),
    reference: text(item.registrationNumber) || String(item.id ?? ""),
    showroomName: text(item.vendorName),
    location: text(item.location) || text(item.city),
    description: text(item.description) || text(item.bio) || undefined,
    activityType: "showroom",
    activityLabel:
      text(item.businessTypeName) || text(businessType.name) || undefined,
    contactPerson: text(item.contactName),
    phone: text(item.phone),
    email: text(item.email),
    submittedAt: text(item.createdAt).slice(0, 10),
    status: mapStatus(item.status),
    rejectionReason: text(item.rejectionReason) || undefined,
    vendorAccount: vendorAccount.id
      ? {
          id: String(vendorAccount.id),
          email: text(vendorAccount.email),
          statusLabel:
            text(userActive.label) ||
            text(userActive.name) ||
            (typeof vendorAccount.userActive === "number"
              ? String(vendorAccount.userActive)
              : undefined),
        }
      : undefined,
    createdShowroom: showroom.id
      ? {
          id: String(showroom.id),
          name: text(showroom.name),
          slug: text(showroom.slug) || undefined,
          branchesCount:
            typeof showroom.branchesCount === "number"
              ? showroom.branchesCount
              : undefined,
          hasActiveContract: Boolean(showroom.activeContract),
          hasActiveVerification: Boolean(showroom.activeVerification),
        }
      : undefined,
    history: timeline.map((event) => {
      const row = record(event);
      const changedBy = record(row.changedBy);
      return {
        id: String(row.id ?? ""),
        status: mapStatus(row.status),
        description: text(row.notes),
        timestamp: text(row.createdAt),
        performedBy: text(changedBy.name) || text(changedBy.email) || undefined,
      };
    }),
  };
};
