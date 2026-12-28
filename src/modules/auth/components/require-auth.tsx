import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";

import { useAuthStore } from "@/shared/store/auth-store";
import type { AuthScope } from "@/shared/types/auth.types";
import { resolveProtectedRedirect } from "../utils/guard-decision";

interface RequireAuthProps {
  area: AuthScope;
  children: ReactNode;
}

export const RequireAuth = ({ area, children }: RequireAuthProps) => {
  const session = useAuthStore((state) => state.session);
  const location = useLocation();
  const redirect = resolveProtectedRedirect(area, session, location.pathname);

  if (redirect) return <Navigate to={redirect} replace />;
  return children;
};
