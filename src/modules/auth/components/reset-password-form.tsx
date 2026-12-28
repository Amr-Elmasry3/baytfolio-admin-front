import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { useQueryStates } from "nuqs";
import { toast } from "sonner";
import { Loader2, RotateCcw } from "lucide-react";

import { AuthReturnLink } from "./auth-return-link";
import { PasswordField } from "../atoms/password-field";
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "../schemas/reset-password.schema";
import { BtnV2 } from "@/shared/components/common";
import { FormAlert } from "@/shared/components/ui";
import ArrowIcon from "@/shared/components/ui/arrow-icon";
import { resetPasswordRequest } from "@/shared/api/auth.api";
import { getAuthPath } from "../utils/auth-paths";
import { applyApiErrors } from "../utils/form-errors";
import { loginSearchParams } from "../utils/login-search-params";
import { clearResetFlow, readResetFlow } from "../utils/reset-flow-storage";

export const ResetPasswordForm = () => {
  const navigate = useNavigate();
  const [params] = useQueryStates(loginSearchParams);
  const [flow] = useState(readResetFlow);
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  if (!flow?.resetToken) {
    return (
      <div className="mt-5 space-y-4">
        <FormAlert variant="error">
          رابط إعادة التعيين غير صالح أو منتهٍ. ابدأ عملية الاستعادة من جديد.
        </FormAlert>
        <Link
          to={getAuthPath("/forgot-password", params.role)}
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

  const onSubmit = async (values: ResetPasswordFormValues) => {
    setFormError(null);
    try {
      await resetPasswordRequest(
        flow.scope,
        flow.email,
        flow.resetToken as string,
        values.password,
        values.confirmPassword,
      );
      clearResetFlow();
      toast.success("تم تحديث كلمة المرور بنجاح، سجّل الدخول الآن.");
      navigate(getAuthPath("/login", params.role), { replace: true });
    } catch (error) {
      setFormError(
        applyApiErrors(form, error, {
          passwordConfirmation: "confirmPassword",
        }),
      );
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="mt-5 space-y-4">
      {formError && <FormAlert variant="error">{formError}</FormAlert>}

      <PasswordField
        control={form.control}
        name="password"
        label="كلمة المرور الجديدة"
        autoComplete="new-password"
        description="استخدم كلمة مرور قوية لا تقل عن 8 أحرف وتحتوي على أرقام ورموز."
      />

      <PasswordField
        control={form.control}
        name="confirmPassword"
        label="تأكيد كلمة المرور"
        autoComplete="new-password"
        showPasswordLabel="إظهار تأكيد كلمة المرور"
        hidePasswordLabel="إخفاء تأكيد كلمة المرور"
      />

      <BtnV2 type="submit" disabled={isSubmitting} className="w-full">
        <span>
          {isSubmitting ? "جاري تحديث كلمة المرور..." : "تحديث كلمة المرور"}
        </span>

        {isSubmitting ? (
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        ) : (
          <RotateCcw aria-hidden="true" className="size-4" />
        )}
      </BtnV2>

      <AuthReturnLink>
        <ArrowIcon className="size-4" />
        <span>العودة لتسجيل الدخول</span>
      </AuthReturnLink>
    </form>
  );
};
