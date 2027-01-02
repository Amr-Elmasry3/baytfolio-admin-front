# Showroom Join Requests (طلبات انضمام المعارض) — API wiring

## Endpoints

- `GET /v1/admin/vendor-registrations?search&status&page&perPage` — list
  (status numeric 0–7). Response: `items` + `pagination`, no `kpis`.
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

- Table, search, status filter, pagination, total count, refresh, CSV of
  the current page.
- Details: showroom/contact/business-type data, timeline history,
  rejection reason, decision banner, quick status save
  (new/under-review/approve/reject).
- Setup wizard: request data prefill and final create via setup endpoint
  (contract dates/amount/limits, verification months when enabled).

## Still mock (no returned data)

- Stats counters (list response has no `kpis`).
- Date, business-type and sort filters: choosing one shows the designed
  list on mock data (no backend params).
- Contacted/qualified/pending-agreement/closed status changes
  (backend accepts only 0/1 via status endpoint).
- Location/legal information (not returned), owner-account fields and
  legal/special-terms fields in the wizard (not in setup payload),
  save-draft.

## Empty states

An empty returned list keeps the table area and shows «لا يوجد حاليًا»,
never mock data.

## Backend missing

- Stats `kpis`, date/business-type/sort params, location and legal
  fields, status transitions beyond 0/1 (except approve/reject),
  owner/legal fields in setup, draft saving.
