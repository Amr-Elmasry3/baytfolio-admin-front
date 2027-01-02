import type { User, UserLoginMethod, UserStatus } from "../types/user";

type RecordValue = Record<string, unknown>;

export const record = (value: unknown): RecordValue =>
  value && typeof value === "object" ? (value as RecordValue) : {};

const text = (value: unknown) =>
  typeof value === "string" && value.trim() ? value : "";
const num = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : 0;

// Documented status values, live-tested 2027-01-02:
// 0 INACTIVE, 1 ACTIVE, 2 PENDING_PASSWORD, 3 BLOCKED.
const statusMap: Record<number, UserStatus> = {
  0: "inactive",
  1: "active",
  2: "pending_password",
  3: "suspended",
};

const loginMethod = (value: string): UserLoginMethod =>
  value === "google" || value === "apple" ? value : "phone_password";

export const mapUser = (raw: unknown): User => {
  const item = record(raw);
  const status = record(item.status);
  const authMethod = record(item.authMethod);
  const name = text(item.name) || "—";

  return {
    id: String(item.id ?? ""),
    userRef: text(item.userRef) || undefined,
    name,
    email: text(item.email) || "—",
    phone: text(item.phone) || "—",
    loginMethod: loginMethod(text(authMethod.value)),
    loginMethodLabel: text(authMethod.label) || undefined,
    status: statusMap[num(status.value)] ?? "inactive",
    statusLabel: text(status.label) || undefined,
    statusDescription: text(status.description) || undefined,
    createdAt: text(item.registeredAt),
    lastLogin: text(item.lastLoginAt),
    avatarInitial: name.replace(/^—$/, "؟").charAt(0),
    canBlock: status.canBlock === true,
    isBlocked: status.isBlocked === true,
  };
};
