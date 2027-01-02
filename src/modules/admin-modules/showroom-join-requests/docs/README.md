# Showroom Join Requests (طلبات انضمام المعارض) — API wiring

## Endpoints

- `GET /v1/admin/vendor-registrations?search&status&businessTypeId&dateFrom&page&perPage`
  — list (status numeric 0–7; date filter sends `dateFrom` for
  last 7/30 days). Response: `kpis` (total/new/underReview/contacted/
  qualified/awaitingAgreement/approved/rejected/closed), `filters`
  (`statuses` with label+count, `businessTypes` id+name), `items`,
  `pagination`.
- `GET /v1/admin/vendor-registrations/{id}` — details incl. `businessType`,
  `rejectionReason`, `timeline`, and for approved requests
  `vendorAccount` (id/email/userActive) and `showroom` (id/name/slug/
  logo/status/branchesCount/activeContract/activeVerification). No
  location or legal fields are returned (live-audited 2027-01-02).
- `PATCH /v1/admin/vendor-registrations/{id}/status` — `0` (new), `1`
  (under review), `4` (contacted), `5` (qualified), `6` (awaiting
  agreement) and `7` (closed), with optional `notes` (live-verified
  2027-01-02; all return 200).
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
  write with fallback, success toast «تم نسخ الطلب بنجاح»), quick status save for every status
  (new/under-review/contacted/qualified/pending-agreement/closed via
  the status endpoint, approve/reject via their dedicated endpoints).
  Once a request is decided (approved or rejected), the backend
  refuses further status changes («لا يمكن عمل تعديل لطلب تم حسمه
  مسبقًا»), so the status selector, note and save button are disabled
  with an explanatory note and no request is sent; any backend error
  message is still shown as a toast.
- Approved-request owner account and created showroom shown in the
  details info card; owner step email prefills from `vendorAccount`.
- Setup wizard: request data prefill and final create via setup endpoint
  (contract dates/amount/limits, verification months when enabled).
  Once the request already has a created showroom, the details banner
  shows «تم إنشاء المعرض بالفعل» with the showroom name and no
  start-setup button, and entering the wizard route shows the same
  already-created state instead of the steps. Approved requests
  without a created showroom keep the setup card.

## UI-only (backend-unsupported, detached from mock data)

Unsupported controls stay visible as designed but never replace real
data with mock rows or values, and never fake success:

- Sort oldest: live-tested sort params are ignored by the backend, so
  the control is UI-only and the real list stays as returned.
- Location/legal information shows only returned values (absent stays
  absent); owner-account and legal/special-terms wizard fields are
  UI-only and are not sent in the setup payload; save-draft shows a
  user-friendly «حفظ المسودة غير متاح حاليًا» toast. User-facing copy
  never mentions the backend; unavailable features say «غير متاح حاليًا».

## Empty states

An empty returned list keeps the table area and shows «لا يوجد حاليًا»,
never mock data.

## Audit outcome (2027-01-02)

Re-audited against live responses and the collection: status
transitions 4–7, `kpis` and `filters` were actually present and are
wired; `vendorAccount`/`showroom` on approved requests were present
and are now wired. Truly absent: location/legal fields in details,
owner/legal/special-terms fields in the setup body (confirmed:
name/bio/status/notes/branch/contract/verification only), any draft
endpoint, and working sort-oldest.

## Backend missing

- Working sort-oldest support, location and legal fields, owner/legal
  fields in setup, draft saving.
