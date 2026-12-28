import type { AuthSession } from "@/shared/types/auth.types";
import type { HeaderUserData } from "@/shared/types/dashboard-header.types";

const initialsOf = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("");

// Header identity comes from the real session; the mock fallback only
// shows if a layout ever renders without one (guards prevent that).
export const headerUserFromSession = (
  session: AuthSession | null,
  fallback: HeaderUserData,
): HeaderUserData =>
  session
    ? {
        name: session.user.name,
        role: session.role || fallback.role,
        initials: initialsOf(session.user.name) || fallback.initials,
      }
    : fallback;
