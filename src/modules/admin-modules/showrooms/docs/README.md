# Admin Showrooms

## Endpoints (live-tested 2027-01-02)

- `GET /v1/admin/showrooms?search&status&contractStatus&page&perPage`
  returns `items`, `kpis`, `pagination`. Search, pagination,
  `status` (1 نشط, 3 موقوف) and `contractStatus=1` (ساري) work live.
- `GET /v1/admin/showrooms/{id}` returns identity, bio, business
  type, vendor account, content quotas, active contract and active
  verification. Unknown id returns 404.
- `PATCH /v1/admin/showrooms/{id}/status` accepts 0 مسودة, 1 نشط,
  2 معلق, 3 موقوف (live-tested and restored). The current UI has no
  status-change control, so it is not wired to any button.

## Wired

- Stats: total, suspended/inactive and needing-renewal from `kpis`.
- Table: name, slug reference, verified badge, business type,
  contact person, showroom/contract status labels, rooms/packages
  quotas, contract end date, row navigation to details.
- Search, showroom-status filter, contract ساري filter, server
  pagination, CSV export of the current page.
- Details: info, owner account, content quotas, contract and
  verification cards from the details response.

## UI-only (detached from fake data)

- Active-showrooms stat card shows «—» (no such counter in `kpis`).
- Activity filter, sort oldest/name, and contract
  expiring/expired filters stay visible; the real list is unchanged.
- Register-new, activity-log, open-join-request, edit-showroom and
  resend-password-link buttons show «غير متاح حاليًا» messages.
- Verification note shows the returned status label, or
  «لا يوجد حاليًا» when absent.

## Empty state

- A returned empty list keeps the table and shows «لا يوجد حاليًا».
