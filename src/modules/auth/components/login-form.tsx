import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";

import { EmailField } from "../atoms/email-field";
import { PasswordField } from "../atoms/password-field";
import { BtnV2 } from "@/shared/components/common";
import { FormAlert } from "@/shared/components/ui";
import { loginRequest } from "@/shared/api/auth.api";
import { useAuthStore } from "@/shared/store/auth-store";
import { loginSchema, type LoginFormValues } from "../schemas/login.schema";
import { getAuthPath } from "../utils/auth-paths";
import { applyApiErrors } from "../utils/form-errors";
import { resolvePostLoginPath } from "../utils/guard-decision";
import type { LoginRole } from "../types/login.types";

export const LoginForm = ({ role }: { role: LoginRole }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const setSession = useAuthStore((state) => state.setSession);
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setFormError(null);
    try {
      const session = await loginRequest(role, values.email, values.password);
      // Cookie is written inside setSession before navigation.
      setSession(session);
      navigate(resolvePostLoginPath(role, searchParams.get("redirect")), {
        replace: true,
      });
    } catch (error) {
      setFormError(applyApiErrors(form, error, { login: "email" }));
    }
  };

  const isSubmitting = form.formState.isSubmitting;
  const formId = `login-form-${role}`;

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      id={formId}
      data-role={role}
      className="space-y-5"
    >
      {formError && <FormAlert variant="error">{formError}</FormAlert>}

      <EmailField control={form.control} name="email" />

      <PasswordField
        control={form.control}
        name="password"
        placeholder="أدخل كلمة المرور"
      />

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 text-sm">
        <Link
          to={getAuthPath("/forgot-password", role)}
          className="font-medium text-auth-link transition-colors hover:text-auth-link-hover hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-auth-focus/40"
        >
          هل نسيت كلمة المرور؟
        </Link>
      </div>

      <BtnV2
        type="submit"
        disabled={isSubmitting}
        form={formId}
        className="w-full"
      >
        {isSubmitting ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}

        {isSubmitting ? (
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        ) : (
          <ArrowLeft className="size-4" />
        )}
      </BtnV2>
    </form>
  );
};
