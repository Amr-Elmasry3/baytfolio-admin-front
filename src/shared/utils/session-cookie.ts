import type { AuthScope, AuthSession } from "@/shared/types/auth.types";

export const SESSION_COOKIE_NAME = "baytfolio_session";

// Display/session data only (name, role, permissions). The real auth
// session is the backend HttpOnly cookie; nothing secret is stored here.
// Interim persistence until the backend exposes a current-user endpoint.
//
// Previous live failure root cause: the whole session (including a
// potentially large permissions array) was serialized into one cookie.
// Browsers silently DROP cookie writes over ~4KB, so on refresh the
// session was gone. Fix: cap the payload (drop permissions, then
// avatar, from the cookie copy only — memory keeps everything),
// verify the write actually landed, and parse tolerantly so missing
// optional fields never invalidate the session.
const SESSION_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;
const MAX_COOKIE_VALUE_LENGTH = 3500;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

export const normalizeScope = (
  value: unknown,
  fallback: AuthScope,
): AuthScope => {
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (normalized.includes("vendor")) return "vendor";
    if (normalized.includes("admin")) return "admin";
  }
  return fallback;
};

export const normalizePermissions = (value: unknown): string[] => {
  if (Array.isArray(value)) {
    return value
      .map((item) =>
        typeof item === "string"
          ? item
          : isRecord(item) && typeof item.name === "string"
            ? item.name
            : null,
      )
      .filter((item): item is string => item !== null);
  }
  if (isRecord(value)) return Object.keys(value);
  return [];
};

// Tolerant session builder: used for the login response AND the cookie
// payload. Only a completely unusable payload returns null.
export const normalizeSession = (
  value: unknown,
  fallbackScope: AuthScope,
  fallbackEmail = "",
): AuthSession | null => {
  if (!isRecord(value)) return null;
  const user = isRecord(value.user) ? value.user : {};
  const email =
    typeof user.email === "string" && user.email ? user.email : fallbackEmail;
  const name =
    typeof user.name === "string" && user.name.trim()
      ? user.name
      : email.split("@")[0] || "مستخدم";
  return {
    user: {
      name,
      avatar: typeof user.avatar === "string" ? user.avatar : null,
      email,
      phone: typeof user.phone === "string" ? user.phone : null,
      scope: normalizeScope(user.scope ?? value.scope, fallbackScope),
    },
    role: typeof value.role === "string" ? value.role : "",
    permissions: normalizePermissions(value.permissions),
  };
};

const encode = (session: AuthSession): string =>
  encodeURIComponent(JSON.stringify(session));

// Cookie copy is size-capped: permissions first, then avatar. The
// in-memory session always keeps the full data.
export const serializeSession = (session: AuthSession): string => {
  const full = encode(session);
  if (full.length <= MAX_COOKIE_VALUE_LENGTH) return full;
  const withoutPermissions = encode({ ...session, permissions: [] });
  if (withoutPermissions.length <= MAX_COOKIE_VALUE_LENGTH) {
    return withoutPermissions;
  }
  return encode({
    ...session,
    permissions: [],
    user: { ...session.user, avatar: null },
  });
};

export const parseSession = (value: string): AuthSession | null => {
  try {
    return normalizeSession(JSON.parse(decodeURIComponent(value)), "admin");
  } catch {
    return null;
  }
};

export const readSessionCookie = (
  cookieHeader: string = typeof document === "undefined" ? "" : document.cookie,
): AuthSession | null => {
  const prefix = `${SESSION_COOKIE_NAME}=`;
  const entry = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));
  return entry ? parseSession(entry.slice(prefix.length)) : null;
};

const cookieAttributes = (maxAgeSeconds: number): string => {
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  return `; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secure}`;
};

// Writes and VERIFIES the cookie landed; retries with a minimal payload
// if the first write was dropped. Returns whether persistence worked.
export const writeSessionCookie = (session: AuthSession): boolean => {
  if (typeof document === "undefined") return false;
  document.cookie =
    `${SESSION_COOKIE_NAME}=${serializeSession(session)}` +
    cookieAttributes(SESSION_MAX_AGE_SECONDS);
  if (readSessionCookie()) return true;
  const minimal: AuthSession = {
    user: { ...session.user, avatar: null, phone: null },
    role: session.role,
    permissions: [],
  };
  document.cookie =
    `${SESSION_COOKIE_NAME}=${encode(minimal)}` +
    cookieAttributes(SESSION_MAX_AGE_SECONDS);
  return readSessionCookie() !== null;
};

export const clearSessionCookie = (): void => {
  if (typeof document === "undefined") return;
  document.cookie = `${SESSION_COOKIE_NAME}=${cookieAttributes(0)}`;
};
