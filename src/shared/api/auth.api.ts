import { httpClient } from "@/shared/api/http-client";
import type { AuthScope, AuthSession } from "@/shared/types/auth.types";
import { normalizeSession } from "@/shared/utils/session-cookie";

interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  data: T;
}

// Scope comes from the endpoint used, never trusted from the payload
// alone: a missing/different user.scope in the response must not
// break the session or send the user to the wrong area.
export const loginRequest = async (
  scope: AuthScope,
  login: string,
  password: string,
): Promise<AuthSession> => {
  const { data } = await httpClient.post<ApiResponse<unknown>>(
    `/v1/${scope}/auth/login`,
    { login, password },
  );
  const session = normalizeSession(data.data, scope, login);
  if (!session) {
    throw new Error("تعذر قراءة بيانات الجلسة من الخادم.");
  }
  return { ...session, user: { ...session.user, scope } };
};

export const logoutRequest = async (scope: AuthScope): Promise<void> => {
  await httpClient.post(`/v1/${scope}/auth/logout`);
};

// The testing backend returns the OTP inside `data` (the collection
// documents data: null); production may omit it. Extract defensively
// from the plausible shapes and keep digits only.
export const extractOtp = (data: unknown): string | undefined => {
  const candidate =
    typeof data === "string" || typeof data === "number"
      ? data
      : data && typeof data === "object"
        ? ((data as Record<string, unknown>).otp ??
          (data as Record<string, unknown>).code ??
          (data as Record<string, unknown>).otp_code)
        : undefined;
  if (typeof candidate !== "string" && typeof candidate !== "number") {
    return undefined;
  }
  const digits = String(candidate).replace(/\D/g, "");
  return digits || undefined;
};

export const forgotPasswordRequest = async (
  scope: AuthScope,
  email: string,
): Promise<string | undefined> => {
  const { data } = await httpClient.post<ApiResponse<unknown>>(
    `/v1/${scope}/auth/forgot-password`,
    { email },
  );
  return extractOtp(data.data);
};

export const sendOtpRequest = async (
  scope: AuthScope,
  email: string,
): Promise<string | undefined> => {
  const { data } = await httpClient.post<ApiResponse<unknown>>(
    `/v1/${scope}/auth/send-otp`,
    { email },
  );
  return extractOtp(data.data);
};

export const verifyOtpRequest = async (
  scope: AuthScope,
  email: string,
  otp: string,
): Promise<string> => {
  const { data } = await httpClient.post<
    ApiResponse<{ resetToken?: string; reset_token?: string }>
  >(`/v1/${scope}/auth/verify-otp`, { email, otp });
  const token = data.data?.resetToken ?? data.data?.reset_token;
  if (!token) throw new Error("تعذر إكمال التحقق، حاول مرة أخرى.");
  return token;
};

export const resetPasswordRequest = async (
  scope: AuthScope,
  email: string,
  resetToken: string,
  password: string,
  passwordConfirmation: string,
): Promise<void> => {
  await httpClient.post(`/v1/${scope}/auth/reset-password`, {
    email,
    resetToken,
    password,
    passwordConfirmation,
  });
};
