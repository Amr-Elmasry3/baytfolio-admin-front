import type { AuthScope, AuthSession } from "@/shared/types/auth.types";

export const dashboardPath = (scope: AuthScope): string =>
  `/${scope}/dashboard`;

// Where a protected area should send the visitor, or null to let in.
export const resolveProtectedRedirect = (
  area: AuthScope,
  session: AuthSession | null,
  currentPath: string,
): string | null => {
  if (!session) {
    const params = new URLSearchParams({
      role: area,
      redirect: currentPath,
    });
    return `/login?${params.toString()}`;
  }
  if (session.user.scope !== area) {
    return dashboardPath(session.user.scope);
  }
  return null;
};

// Where a guest-only page (/, /login) should send the visitor, or
// null to let them stay. Signed-in users never see the login page.
export const resolveGuestRedirect = (
  session: AuthSession | null,
): string | null => (session ? dashboardPath(session.user.scope) : null);

// Only honour post-login redirects inside the user's own area.
export const resolvePostLoginPath = (
  scope: AuthScope,
  redirect: string | null,
): string =>
  redirect && redirect.startsWith(`/${scope}/`)
    ? redirect
    : dashboardPath(scope);
