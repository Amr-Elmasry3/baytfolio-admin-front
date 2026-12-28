# Auth — Admin & Vendor Authentication

Complete authentication wiring for both dashboards on
`feature/api-integration`. Employees sign in through the same login
endpoints as their scope.

## API

Base URL from `VITE_API_URL` in `.env.local` (ends with `/api`;
`.env.example` stays empty). All requests send credentials (HttpOnly
cookie session, no token in body) and `Accept-Language: ar`.

| Flow       | Endpoint                                | Body                                                    |
| ---------- | --------------------------------------- | ------------------------------------------------------- |
| Login      | `POST /v1/{admin,vendor}/auth/login`    | `{ login, password }`                                   |
| Logout     | `POST /v1/{admin,vendor}/auth/logout`   | —                                                       |
| Forgot     | `POST /v1/{scope}/auth/forgot-password` | `{ email }`                                             |
| Resend OTP | `POST /v1/{scope}/auth/send-otp`        | `{ email }`                                             |
| Verify OTP | `POST /v1/{scope}/auth/verify-otp`      | `{ email, otp }`                                        |
| Reset      | `POST /v1/{scope}/auth/reset-password`  | `{ email, resetToken, password, passwordConfirmation }` |

Login 200 `data`: `{ user: { name, avatar, email, phone, scope },
role, permissions[] }`. Errors: `{ message, errors?: { field:
[messages] } }` — 422 mapped to fields (`login`→email, `otp`→code,
`passwordConfirmation`→confirmPassword), 401/403/404/429/network shown
as Arabic form alerts.

## Session model

No current-user (`/me`) endpoint exists yet, so the login response
session data is persisted in a frontend-readable cookie
(`baytfolio_session`, display data only, 30 days, `Path=/`,
`SameSite=Lax`, `Secure` on https) and hydrated synchronously on
load — refresh keeps the user signed in and the header shows real
name/role/avatar.

Hardening (previous live failure): the cookie payload is size-capped
(permissions, then avatar, dropped from the cookie copy only —
browsers silently drop cookie writes over ~4KB), the write is
verified and retried minimal, parsing is tolerant of missing
optional fields, and scope is taken from the login endpoint used,
not trusted from the payload alone. Replace this with a backend
`/me` endpoint when available.

Cleared on logout (even if the request fails) and on any 401 from a
non-auth request (redirect to `/login?role=<scope>`). Login/OTP 401s
stay form errors.

## Logout

Header profile menu (shared admin + vendor): تسجيل الخروج opens a
confirmation AlertDialog first; only confirming calls the scope
logout endpoint. After logout the user lands on
`/login?role=<scope>&redirect=<page they logged out from>`, so the
next login returns to that same page. The header notifications
button is hidden (`showNotifications: false` in admin layout) until
the backend ships notification endpoints; its code is kept.

## Guards

- Unauthenticated `/admin/*` or `/vendor/*` → `/login?role=<area>&redirect=<path>`, returning after login (own area only).
- Authenticated other-area visit → own dashboard.
- Authenticated `/` or `/login` → the valid in-scope `redirect` target when present, otherwise own dashboard (never sees login). The guard owns this decision, so it cannot race the login form's navigation.

## Login page

Admin/vendor tabs side by side (`grid-cols-2`), tab in nuqs
`?role=`. "Remember me" is hidden (backend does not support it; not
rendered, collected, or sent).

## Forgot / OTP / reset

Reset state (scope, email, OTP, resetToken, sentAt) in
sessionStorage, never the URL. If the testing backend returns the
OTP inside `data`, it auto-fills the OTP input (forgot + resend);
manual entry always works, production `data: null` starts empty.

Frontend OTP simulation (backend rate limiting unconfirmed; refresh
resets the attempt counter): 60s resend countdown, 10-minute code
validity, lock after 5 wrong attempts (input, submit, and resend
disabled with an Arabic explanation). Success → toast + login page.
