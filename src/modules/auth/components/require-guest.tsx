import type { ReactNode } from "react";
import { Navigate, useSearchParams } from "react-router";

import { useAuthStore } from "@/shared/store/auth-store";
import { resolveGuestRedirect } from "../utils/guard-decision";

export const RequireGuest = ({ children }: { children: ReactNode }) => {
  const session = useAuthStore((state) => state.session);
  const [searchParams] = useSearchParams();
  const redirect = resolveGuestRedirect(session, searchParams.get("redirect"));

  if (redirect) return <Navigate to={redirect} replace />;
  return children;
};
