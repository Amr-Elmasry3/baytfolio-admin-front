import {
  LoginPage,
  ForgotPasswordPage,
  VerifyOtpPage,
  ResetPasswordPage,
  RequireGuest,
} from "@/modules/auth";
import { HomePage, NotFoundPage } from "@/modules/app-pages";

export const publicRoutes = [
  {
    path: "/",
    element: (
      <RequireGuest>
        <HomePage />
      </RequireGuest>
    ),
  },
  {
    path: "login",
    element: (
      <RequireGuest>
        <LoginPage />
      </RequireGuest>
    ),
  },
  {
    path: "forgot-password",
    children: [
      { index: true, Component: ForgotPasswordPage },
      { path: "verify-otp", Component: VerifyOtpPage },
    ],
  },
  { path: "/reset-password", Component: ResetPasswordPage },
  {
    path: "*",
    Component: NotFoundPage,
  },
];
