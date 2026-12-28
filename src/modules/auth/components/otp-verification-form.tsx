import { Controller } from "react-hook-form";
import { Link } from "react-router";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { AlertCircle, Loader2 } from "lucide-react";

import { AuthReturnLink } from "./auth-return-link";
import { OtpResendBar } from "../components/otp-resend-bar";
import { BtnV2 } from "@/shared/components/common";
import ArrowIcon from "@/shared/components/ui/arrow-icon";
import {
  FieldError,
  FormAlert,
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/shared/components/ui";
import { useOtpVerificationForm } from "../hooks/use-otp-verification-form";

const OTP_LENGTH = 6;

export const OtpVerificationForm = () => {
  const {
    form,
    flow,
    formError,
    locked,
    canResend,
    formattedCountdown,
    handleResend,
    onSubmit,
  } = useOtpVerificationForm();

  if (!flow) {
    return (
      <div className="mt-7 space-y-5">
        <FormAlert variant="error">
          انتهت جلسة الاستعادة أو لم تبدأ بعد. ابدأ من صفحة نسيت كلمة المرور.
        </FormAlert>
        <Link
          to="/forgot-password"
          className="mx-auto flex w-fit text-sm font-medium text-auth-link hover:underline"
        >
          الذهاب إلى نسيت كلمة المرور
        </Link>
        <AuthReturnLink>
          <ArrowIcon className="size-4" />
          <span>العودة لتسجيل الدخول</span>
        </AuthReturnLink>
      </div>
    );
  }

  const isSubmitting = form.formState.isSubmitting;

  return (
    <form onSubmit={onSubmit} id="verify-otp-form" className="mt-7 space-y-5">
      {formError && <FormAlert variant="error">{formError}</FormAlert>}

      <div>
        <Controller
          control={form.control}
          name="code"
          render={({ field, fieldState }) => (
            <>
              <InputOTP
                {...field}
                disabled={locked}
                maxLength={OTP_LENGTH}
                pattern={REGEXP_ONLY_DIGITS}
                aria-invalid={fieldState.invalid}
                containerClassName="justify-center"
              >
                <InputOTPGroup className="rounded-md gap-2">
                  {Array.from({ length: OTP_LENGTH }, (_, index) => (
                    <InputOTPSlot
                      key={index}
                      index={index}
                      className="size-9 min-[430px]:size-11 xs:size-12 rounded-lg sm:rounded-xl border text-xl font-inter font-bold"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>

              <FieldError
                className="mt-2 text-center text-sm leading-5"
                errors={[fieldState.error]}
              />
            </>
          )}
        />
      </div>

      <OtpResendBar
        canResend={canResend}
        formattedCountdown={formattedCountdown}
        onResend={() => void handleResend()}
      />

      <BtnV2
        type="submit"
        form="verify-otp-form"
        disabled={locked || isSubmitting}
        className="w-full"
      >
        {isSubmitting ? "جاري التحقق..." : "تأكيد"}
        {isSubmitting ? (
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        ) : (
          <ArrowIcon className="size-4" />
        )}
      </BtnV2>

      <div className="rounded-md bg-auth-notice-bg px-3 py-2 text-center text-sm leading-5 text-text-secondary">
        <span className="inline-flex items-center gap-1">
          <AlertCircle
            aria-hidden="true"
            className="size-3.5 text-auth-warning"
          />
          تنتهي صلاحية الرمز خلال 10 دقائق لحماية حسابك.
        </span>
      </div>

      <AuthReturnLink>
        <ArrowIcon className="size-4" />
        <span>العودة لتسجيل الدخول</span>
      </AuthReturnLink>
    </form>
  );
};
