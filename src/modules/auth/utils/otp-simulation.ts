// Frontend OTP simulation (backend rate limiting is unconfirmed).
// A page refresh resets the attempt counter — agreed interim behavior.
export const OTP_RESEND_DELAY_SECONDS = 60;
export const OTP_VALIDITY_MS = 10 * 60 * 1000;
export const OTP_MAX_WRONG_ATTEMPTS = 5;

export const isOtpExpired = (
  sentAt: number | null,
  now: number = Date.now(),
): boolean => sentAt !== null && now - sentAt > OTP_VALIDITY_MS;

export const isOtpLocked = (wrongAttempts: number): boolean =>
  wrongAttempts >= OTP_MAX_WRONG_ATTEMPTS;

export const resendSecondsRemaining = (
  sentAt: number | null,
  now: number = Date.now(),
): number => {
  if (sentAt === null) return 0;
  const elapsed = Math.floor((now - sentAt) / 1000);
  return Math.max(0, OTP_RESEND_DELAY_SECONDS - elapsed);
};
