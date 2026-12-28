import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import { useQueryStates } from "nuqs";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

import { AuthReturnLink } from "./auth-return-link";
import { EmailField } from "../atoms/email-field";
import { BtnV2 } from "@/shared/components/common";
import { FormAlert } from "@/shared/components/ui";
import { forgotPasswordRequest } from "@/shared/api/auth.api";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "../schemas/forgot-password.schema";
import { getAuthPath } from "../utils/auth-paths";
import { applyApiErrors } from "../utils/form-errors";
import { loginSearchParams } from "../utils/login-search-params";
import { startResetFlow } from "../utils/reset-flow-storage";

export const ForgotPasswordForm = () => {
  const navigate = useNavigate();
  const [params] = useQueryStates(loginSearchParams);
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setFormError(null);
    try {
      const otp = await forgotPasswordRequest(params.role, values.email);
      startResetFlow(params.role, values.email, otp);
      navigate(getAuthPath("/forgot-password/verify-otp", params.role));
    } catch (error) {
      setFormError(applyApiErrors(form, error));
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="mt-7 space-y-5">
      {formError && <FormAlert variant="error">{formError}</FormAlert>}

      <EmailField
        control={form.control}
        name="email"
        description="يجب أن يكون البريد مسجلاً ضمن صلاحيات الإدارة المعتمدة."
      />

      <BtnV2
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="h-10 w-full rounded-md bg-auth-navy text-base text-primary-foreground shadow-sm hover:bg-auth-navy-hover focus-visible:border-auth-focus focus-visible:ring-auth-focus/40"
      >
        <span>
          {isSubmitting ? "جاري إرسال الرمز..." : "إرسال رمز الاستعادة"}
        </span>

        {isSubmitting ? (
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        ) : (
          <ArrowLeft aria-hidden="true" className="size-4" />
        )}
      </BtnV2>

      <AuthReturnLink>
        <ArrowRight className="size-4" /> <span>العودة لتسجيل الدخول</span>
      </AuthReturnLink>
    </form>
  );
};
