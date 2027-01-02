# Admin Reviews

## Endpoints (live-tested 2027-01-02)

- `GET /v1/admin/reviews` — returns `kpis` (total/pending/rejected),
  `items`, `pagination`. Search, `page`/`perPage`, `status`
  0 pending / 1 published / 2 rejected / 3 hidden, and `rating`
  filter correctly. No `filters` in the response.
- `GET /v1/admin/reviews/{id}` — reviewRef, formatted date, customer
  (masked phone, email may be empty), rating score/percentage/
  sentiment, target type/name/sku/image, showroom, comment,
  operational note.
- `PATCH /v1/admin/reviews/{id}/status` — 1 publish, 3 hide,
  0 restore all live-tested and restored; 2 reject requires
  `rejectReason` (422 without it), live-tested with a reason and
  restored to pending.
- `GET /v1/admin/reviews/export` returns CSV live, but the design
  has no export control, so it is not wired.

## Wired

- Heading badges from `kpis` total/pending, results count, table,
  search, status filter (all + pending/published/rejected/hidden)
  and rating filter (all + 5–1 stars), server pagination (10/page).
- Details dialog from the details response; publish/hide/reject
  actions with reject-reason input, toasts, and refetch; the action
  matching the current status is hidden in the dialog.
- Empty returned list shows «لا يوجد حاليًا»; absent email/values
  show «—».

## UI only

- Comment language label in the dialog is static; language is not
  returned in the details response.
