import { BtnV2 } from "@/shared/components/common";
import { Clock3 } from "lucide-react";

interface OtpResendBarProps {
  canResend: boolean;
  formattedCountdown: string;
  onResend: () => void;
}

export const OtpResendBar = ({
  canResend,
  formattedCountdown,
  onResend,
}: OtpResendBarProps) => {
  return (
    <div className="flex items-center justify-between text-sm leading-5">
      <BtnV2
        variant="none"
        type="button"
        disabled={!canResend}
        onClick={onResend}
        className="cursor-pointer font-medium text-auth-text-muted transition-colors enabled:text-auth-link-hover enabled:hover:underline disabled:cursor-not-allowed disabled:opacity-70"
      >
        طلب رمز جديد
      </BtnV2>
      <span className="flex items-center gap-1.5 text-text-secondary">
        <Clock3 aria-hidden="true" className="size-3.5 text-auth-text-muted" />
        {canResend ? (
          "يمكنك طلب رمز جديد الآن"
        ) : (
          <>
            إعادة الإرسال خلال:
            <b className="font-semibold text-auth-navy">{formattedCountdown}</b>
          </>
        )}
      </span>
    </div>
  );
};
