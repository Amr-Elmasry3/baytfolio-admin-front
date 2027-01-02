# Admin Users

## Endpoints (live-tested 2027-01-02)

- `GET /v1/admin/users` — returns `kpis`, `items`, `pagination`.
  Search, `page`/`perPage`, `status=0` (غير نشط), `status=1` (نشط),
  `status=3` (محظور),
  and `authMethod=google|phone_password` filter correctly.
- `GET /v1/admin/users/{id}` — account, auth method, and status with
  `label`, `description`, `isBlocked`, `canBlock`. Unknown id: 404.
- `PATCH /v1/admin/users/{id}/status` — documented values
  0 INACTIVE, 1 ACTIVE, 2 PENDING_PASSWORD, 3 BLOCKED. Blocking (3)
  was live-tested on a test user and restored to 0.
- `DELETE /v1/admin/users/{id}` is documented but the design has no
  delete control, so it is not wired and was not executed.

## Wired

- Stats cards from `kpis`: total, active (with computed percentage),
  blocked, and deletion requests from `kpis.inactive` (confirmed
  meaning). Pagination defaults to 10 per page (10/20/50 selectable).
- Table, search, status filter (نشط/غير نشط/محظور), login-method filter
  (الهاتف وكلمة المرور/Google), server pagination, CSV of the
  current page, row navigation to `/admin/users/{id}`.
- Details page cards from the details response; block button sends
  status 3 when `canBlock`, with success/error toasts and refetch.
- Absent phone/email show «—». Empty returned list shows
  «لا يوجد حاليًا».

## UI only (detached from mock data, real list stays)

- Sort oldest: sort values are ignored live.
