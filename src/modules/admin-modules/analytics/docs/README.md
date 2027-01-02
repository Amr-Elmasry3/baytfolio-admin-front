# Admin Analytics & Reports

## Endpoints (live-tested 2027-01-02)

- `GET /v1/admin/analytics?period=...` — previously 404 live, now works.
  Periods `this_month`, `last_3_months`, `this_year`, and `custom` with
  `startDate`/`endDate` all return data. Response: `period`,
  `platformTotals` (clients, active showrooms, published rooms/packages),
  `revenueBreakdown` (contracts/verifications/promotions values, total),
  `reviewsAnalytics`, `registrationFunnel`, `categoryBreakdown`, and
  `topShowrooms` (id, name, published rooms/packages, approved reviews,
  rating average).
- `GET /v1/admin/analytics/export` — returns a CSV of top showrooms
  live; the design has no export button, so it is not wired.

## Wired

- Period tabs (this month / last 3 months / this year / custom dates)
  and the refresh button refetch the endpoint; period and dates live in
  the URL (nuqs).
- Period summary cards from `platformTotals`, approved reviews, and
  promotions value; commercial cards from `revenueBreakdown`.
- Most-active showrooms table (top 5) with rooms/packages/total and a
  link to `/admin/showrooms/{id}`.
- Empty returned lists show «لا يوجد حاليًا»; absent values «—».

## UI only

- Platform-activity chart: no weekly activity series is returned, so
  the card shows «لا يوجد حاليًا».
- Expiring-contracts table and card: no expiring contracts are
  returned, so the table shows «لا يوجد حاليًا» and the card «—».
- Card change/growth values and commercial detail counts show «—»:
  no growth or count values are returned. Summary values are platform
  totals, not new-in-period counts.
