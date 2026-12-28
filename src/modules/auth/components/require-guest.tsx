import type { ReactNode } from "react";
import { Navigate } from "react-router";

import { useAuthStore } from "@/shared/store/auth-store";
import { resolveGuestRedirect } from "../utils/guard-decision";

export const RequireGuest = ({ children }: { children: ReactNode }) => {
  const session = useAuthStore((state) => state.session);
  const redirect = resolveGuestRedirect(session);

  if (redirect) return <Navigate to={redirect} replace />;
  return children;
};
