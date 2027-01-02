# Admin Commercial Accounts & Limits

## Endpoints (live-tested 2027-01-02)

- `GET /v1/admin/commercial-accounts` — previously 404 live, now returns
  `kpis`, `filters` (contract statuses with labels, limit status values),
  `items`, and `pagination`. Search, `contractStatus`, `limitStatus`
  (`near_limit`/`exceeded`), and `page`/`perPage` filter correctly.
  Each item returns the account name, active contract (number, dates,
  days remaining, room/package limits, status), rooms/packages usage,
  financial summary, verification, and contracting party.
- `PATCH /v1/admin/commercial-accounts/{id}/limits` — `maxRooms` and
  `maxPackages`, both required (422 when missing, 404 for a wrong id).
  Live-tested by raising both limits and restoring the original values.

## Wired

- Accounts table (account, contract number/status, verification,
  rooms/packages usage, contract end, details action) with search,
  contract-status filter (all + every returned status), limit-status
  filter (all/near limit/exceeded), results count, and server
  pagination (10/page). Clicking a row opens the account details page
  at `/admin/business-accounts/{id}`.
- No documented details endpoint exists, so the details page resolves
  the account from the commercial-accounts list response by id.
- Details header (name, contract number, contract status,
  verified badge when verification status is approved), rooms/packages
  usage cards, and the vendor preview with contract end date and days
  remaining.
- Edit-limits form for rooms/packages; the save button stays disabled
  at reduced opacity until a value changes, then enables at full
  opacity; while saving it is disabled and shows
  «جاري حفظ التعديلات...» with a spinner.
- Empty returned list shows «لا يوجد حاليًا»; absent values «—».

## UI only

- Team-members and storage usage cards show «—»: no team or storage
  usage is returned in the response.
- Plan name in the header badge and vendor preview: no plan name is
  returned, so the contract number/status are shown instead.
