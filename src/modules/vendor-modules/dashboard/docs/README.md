# Vendor Dashboard (نظرة عامة) — API wiring

## Endpoint

`GET /v1/vendor/dashboard` via the shared axios client
(`withCredentials`, `Accept-Language: ar`, base from `VITE_API_URL` in
`.env.local`). Live-tested with the vendor test account: 200 with
`showroom`, `contract`, `quota`, `summary`, `recentRooms`, and
`recentReviews`. The usage-limits refresh button re-fetches it.

## Wired from the response

- `summary.rooms.published`, `summary.packages.published`,
  `summary.promotions.active`, and `summary.promotions.pending`: the
  four stat cards.
- `summary.rooms` / `summary.packages` total and published counts:
  content-status donuts (unpublished is total minus published).
- `quota.rooms` / `quota.packages` used and max: usage-limit rings.
- `recentReviews` (first two): latest reviews, reply state from
  `hasReply`, and the reply link carries the real review id.
- `summary.reviews.averageRating` and `totalApproved`: reviews summary
  chip.

## UI-only / backend missing

- Active campaigns card shows «لا يوجد حاليًا»: the response returns
  promotion counts only, no active-campaign list (name, dates, views,
  remaining days).
- Review reply text and reply time are not returned (only `hasReply`),
  so a replied review shows «تم الرد» without a reply box.
- Absent scalar values show «—»; an empty returned reviews list shows
  «لا يوجد حاليًا».
