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

// Only honour post-login redirects inside the user's own area.
export const resolvePostLoginPath = (
  scope: AuthScope,
  redirect: string | null,
): string =>
  redirect && redirect.startsWith(`/${scope}/`)
    ? redirect
    : dashboardPath(scope);

// Where a guest-only page (/, /login) should send the visitor, or
// null to let them stay. Signed-in users never see the login page.
// A valid in-scope `redirect` param wins over the dashboard: this is
// the single decision for where a signed-in visitor lands, so the
// guard and the login form can never race to different targets.
export const resolveGuestRedirect = (
  session: AuthSession | null,
  redirect: string | null = null,
): string | null =>
  session ? resolvePostLoginPath(session.user.scope, redirect) : null;
