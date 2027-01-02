# Admin Promotions

## Endpoints (live-tested 2027-01-02)

- `GET /v1/admin/promotions/active` — `kpis.activeCount`, `items`,
  `pagination`, `ruleNote`. Search, `type` room/package/banner, and
  `page`/`perPage` filter correctly. `status` is ignored live.
- `GET /v1/admin/promotions/requests` — `kpis.pendingCount`, `items`
  (empty live), `pagination`, `ruleNote`.
- `GET /v1/admin/promotions/{id}` — refCode, request date, status,
  target entity (with id), showroom (with id/code), pricing,
  operational rule, moderation.
- `PATCH /v1/admin/promotions/{id}/status` — 2 approve/start,
  3 expired, 4 reject requiring `rejectReason` (422 without it);
  sending 1 also approves and lands on 2; 0 is invalid (422). All
  live-tested and restored to active.
- `GET /v1/admin/promotions/pricing` — types with daily prices,
  lastUpdated, protection rule, channels.
- `PUT /v1/admin/promotions/pricing/update` — room/package/banner
  prices; live-tested with the same values.

## Wired

- Tab counts and filter badges from `kpis`, both tables, search,
  type filter (all/room/package/banner), status filter (all +
  pending/active/expired/rejected; sent on requests, UI-only on the
  active tab where it is ignored), server pagination (10/page).
- Request dialog from details; approve/reject with reject-reason
  input, toasts, refetch; current-status action hidden.
- Pricing tab prices/descriptions/last-updated/protection/channels
  from the response; save updates prices. The save button stays
  disabled at reduced opacity until any of the three prices changes,
  then enables at full opacity; while saving it is disabled and shows
  «جاري حفظ التعديلات...» with a spinner.
- Export-log button downloads the current page rows as a frontend CSV
  file, for active promotions or promotion requests depending on the
  open tab.
- Empty returned list shows «لا يوجد حاليًا»; absent values «—».

## UI only

- Site-preview button shows «غير متاح حاليًا»; no preview link is
  returned in the details response.
- Status filter on the active tab (ignored live).
