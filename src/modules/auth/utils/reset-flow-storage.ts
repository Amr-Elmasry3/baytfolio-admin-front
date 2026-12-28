import type { AuthScope } from "@/shared/types/auth.types";

// Reset-flow state lives in sessionStorage (never the URL): survives
// refresh inside the tab, dropped when the tab closes.
const KEYS = {
  scope: "baytfolio_reset_scope",
  email: "baytfolio_reset_email",
  otp: "baytfolio_reset_otp",
  resetToken: "baytfolio_reset_token",
  sentAt: "baytfolio_reset_sent_at",
} as const;

const read = (key: string): string | null => {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, value: string | null): void => {
  try {
    if (value === null) window.sessionStorage.removeItem(key);
    else window.sessionStorage.setItem(key, value);
  } catch {
    // Storage unavailable: flow still works via manual entry.
  }
};

export interface ResetFlowState {
  scope: AuthScope;
  email: string;
  otp: string | null;
  resetToken: string | null;
  sentAt: number | null;
}

export const startResetFlow = (
  scope: AuthScope,
  email: string,
  otp: string | undefined,
): void => {
  write(KEYS.scope, scope);
  write(KEYS.email, email);
  write(KEYS.otp, otp ?? null);
  write(KEYS.resetToken, null);
  write(KEYS.sentAt, String(Date.now()));
};

export const updateResetOtp = (otp: string | undefined): void => {
  write(KEYS.otp, otp ?? null);
  write(KEYS.sentAt, String(Date.now()));
};

export const saveResetToken = (token: string): void =>
  write(KEYS.resetToken, token);

export const readResetFlow = (): ResetFlowState | null => {
  const email = read(KEYS.email);
  if (!email) return null;
  const sentAtRaw = read(KEYS.sentAt);
  const sentAt = sentAtRaw ? Number(sentAtRaw) : NaN;
  return {
    scope: read(KEYS.scope) === "vendor" ? "vendor" : "admin",
    email,
    otp: read(KEYS.otp),
    resetToken: read(KEYS.resetToken),
    sentAt: Number.isFinite(sentAt) ? sentAt : null,
  };
};

export const clearResetFlow = (): void => {
  Object.values(KEYS).forEach((key) => write(key, null));
};
