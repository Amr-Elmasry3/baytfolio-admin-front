import { useMemo, useState, useSyncExternalStore } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useQueryStates } from "nuqs";

import { sendOtpRequest, verifyOtpRequest } from "@/shared/api/auth.api";
import {
  otpVerificationSchema,
  type OtpVerificationValues,
} from "@/modules/auth/schemas/otp-verification.schema";
import { getAuthPath } from "@/modules/auth/utils/auth-paths";
import { applyApiErrors } from "@/modules/auth/utils/form-errors";
import { loginSearchParams } from "@/modules/auth/utils/login-search-params";
import {
  createCountdownStore,
  formatCountdown,
} from "@/modules/auth/utils/otp-countdown";
import {
  OTP_RESEND_DELAY_SECONDS,
  isOtpExpired,
  isOtpLocked,
} from "@/modules/auth/utils/otp-simulation";
import {
  readResetFlow,
  saveResetToken,
  updateResetOtp,
} from "@/modules/auth/utils/reset-flow-storage";

const EXPIRED_MESSAGE = "انتهت صلاحية رمز التحقق، اطلب رمزًا جديدًا للمتابعة.";
const LOCKED_MESSAGE =
  "تم قفل التحقق بعد 5 محاولات غير صحيحة. ابدأ عملية الاستعادة من جديد.";

export function useOtpVerificationForm() {
  const navigate = useNavigate();
  const [params] = useQueryStates(loginSearchParams);
  const [flow] = useState(readResetFlow);
  const [formError, setFormError] = useState<string | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [sentAt, setSentAt] = useState<number | null>(flow?.sentAt ?? null);
  const [isResending, setIsResending] = useState(false);

  const countdownStore = useMemo(
    () => createCountdownStore(OTP_RESEND_DELAY_SECONDS, flow?.sentAt ?? null),
    [flow?.sentAt],
  );
  const secondsRemaining = useSyncExternalStore(
    countdownStore.subscribe,
    countdownStore.getSnapshot,
    countdownStore.getSnapshot,
  );

  const form = useForm<OtpVerificationValues>({
    resolver: zodResolver(otpVerificationSchema),
    // Auto-complete: OTP returned in `data` by the testing backend.
    defaultValues: { code: flow?.otp ?? "" },
  });

  const locked = isOtpLocked(wrongAttempts);
  const expired = isOtpExpired(sentAt);

  async function onSubmit(values: OtpVerificationValues) {
    if (!flow || locked) return;
    if (isOtpExpired(sentAt)) {
      setFormError(EXPIRED_MESSAGE);
      return;
    }
    setFormError(null);
    try {
      const token = await verifyOtpRequest(flow.scope, flow.email, values.code);
      saveResetToken(token);
      navigate(getAuthPath("/reset-password", params.role));
    } catch (error) {
      const attempts = wrongAttempts + 1;
      setWrongAttempts(attempts);
      const message = applyApiErrors(form, error, { otp: "code" });
      setFormError(isOtpLocked(attempts) ? LOCKED_MESSAGE : message);
    }
  }

  async function handleResend() {
    if (!flow || locked || secondsRemaining > 0 || isResending) return;
    setIsResending(true);
    setFormError(null);
    try {
      const otp = await sendOtpRequest(flow.scope, flow.email);
      updateResetOtp(otp);
      setSentAt(Date.now());
      countdownStore.restart();
      if (otp) form.setValue("code", otp);
    } catch (error) {
      setFormError(applyApiErrors(form, error, { otp: "code" }));
    } finally {
      setIsResending(false);
    }
  }

  return {
    form,
    flow,
    formError,
    locked,
    expired,
    isResending,
    canResend: !locked && secondsRemaining === 0,
    formattedCountdown: formatCountdown(secondsRemaining),
    handleResend,
    onSubmit: form.handleSubmit(onSubmit),
  };
}
