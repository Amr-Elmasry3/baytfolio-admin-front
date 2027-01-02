# سجل العمليات والتدقيق (Admin)

## Endpoint

- `GET /v1/admin/audit-logs?search&module&action&userId&date&page&perPage`
  (live-tested 2027-01-02; returns `kpis/filters/items/pagination`).

## Wired

- Stats cards from `kpis` (today, sensitiveCount, uniqueAdmins/totalAdmins,
  rejectedAttempts).
- Table with search, module/action/admin filters from returned `filters`
  options, date filter, server pagination (10 per page), refresh refetch.
- Diff panel and details dialog from returned old/new values, signature,
  target, IP, platform and user agent; copy-JSON and print actions.
- CSV export of the current page from the frontend.

## Still UI-only / backend-missing

- Location in the details dialog shows «—» (not returned).
- Revision numbers in diff boxes show «—» (not returned).
- Justification shows «—» when `note` is absent.
- Stats card footers show «—» (activity rate, documentation percentage,
  active sessions and WAF status are not returned).

## Empty states

- Empty list and empty old/new state show «لا يوجد حاليًا».
- Absent scalar values show «—».
