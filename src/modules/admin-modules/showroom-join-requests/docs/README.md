# Showroom Join Requests (طلبات انضمام المعارض) — API wiring

## Endpoints

- `GET /v1/admin/vendor-registrations?search&status&businessTypeId&dateFrom&page&perPage`
  — list (status numeric 0–7; date filter sends `dateFrom` for
  last 7/30 days). Response: `kpis` (total/new/underReview/contacted/
  qualified/awaitingAgreement/approved/rejected/closed), `filters`
  (`statuses` with label+count, `businessTypes` id+name), `items`,
  `pagination`.
- `GET /v1/admin/vendor-registrations/{id}` — details incl. `businessType`,
  `rejectionReason`, `timeline`.
- `PATCH /v1/admin/vendor-registrations/{id}/status` — only `0` (new) and
  `1` (under review), with optional `notes`.
- `POST /v1/admin/vendor-registrations/{id}/approve` — `{ notes }`.
- `POST /v1/admin/vendor-registrations/{id}/reject` — `{ reason }`
  (note field, default reason when empty).
- `POST /v1/admin/vendor-registrations/{id}/setup` — showroom, branch,
  contract and optional verification from the wizard.

## Wired

- Stats counters from `kpis`; table, search, status filter (options and
  counts from `filters.statuses`), business-type filter (options from
  `filters.businessTypes`, sent as `businessTypeId`), date filter
  (`dateFrom`), pagination, total count, refresh, CSV of current page.
- Table rows have no actions (3-dots) menu; opening a request is the
  row action.
- Details: showroom/contact/business-type data, timeline history,
  rejection reason, decision banner, copy-reference button (clipboard
  write with fallback, success toast «تم نسخ الطلب بنجاح»), quick status save
  (new/under-review/approve/reject).
- Setup wizard: request data prefill and final create via setup endpoint
  (contract dates/amount/limits, verification months when enabled).

## Still mock (no returned data)

- Sort oldest: backend accepts it but the effect is unconfirmed, so
  choosing it shows the designed list on mock data.
- Contacted/qualified/pending-agreement/closed status changes
  (backend accepts only 0/1 via status endpoint).
- Location/legal information (not returned), owner-account fields and
  legal/special-terms fields in the wizard (not in setup payload),
  save-draft.

## Empty states

An empty returned list keeps the table area and shows «لا يوجد حاليًا»,
never mock data.

## Backend missing

- Confirmed sort effect, location and legal fields, status transitions
  beyond 0/1 (except approve/reject), owner/legal fields in setup,
  draft saving.
