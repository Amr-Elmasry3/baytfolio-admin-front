# Vendor Showroom Profile (ملف المعرض) — API wiring

## Endpoints

- `GET /v1/vendor/showroom` — identity tab data.
- `POST /v1/vendor/showroom/update` — save name, phone, whatsapp, bio.
- `GET /v1/vendor/showroom/contract` — contract tab (singular; the
  plural `contracts` endpoint returned 404 in earlier live checks).
- `GET /v1/vendor/showroom/verification` — verification status and
  monthly price.
- `POST /v1/vendor/showroom/verification` with `{ month }` — apply.
- `GET /v1/vendor/showroom/branches` is documented but the design has
  no branches section, so it is not wired.

All calls go through the shared axios client (`withCredentials`,
`Accept-Language: ar`, base from `VITE_API_URL` in `.env.local`).

## Wired from the responses

- Identity: showroom name, about (bio), phone, whatsapp, current
  activity type label, logo and cover image when returned. Save bar is
  disabled at reduced opacity until a value changes and shows
  «جاري حفظ التعديلات...» while saving; cancel restores saved values.
- Contract: contract number and status badge, start/end dates,
  remaining days, contract value, and rooms/packages usage when
  returned in the contract response.
- Verification: status (unverified / under-review / verified), monthly
  price, plan totals from the monthly price, apply request with the
  chosen months, verified period and paid amount when returned, and
  history rows when returned.

## UI-only / backend missing

- Activity type select shows the current value only and is disabled:
  no option list is returned and the update body has no activity-type
  field.
- Changing logo/cover shows «تغيير الصورة غير متاح حاليًا»: the update
  body accepts image path strings only and no upload endpoint is
  documented. Preview opens the returned cover image.
- Verification plan cards (1/3/12 months) have no returned plan
  prices; only a single monthly price is returned, so card amounts
  are derived from it and show «—» when it is absent.
- Absent scalar values show «—»; an empty verification history shows
  «لا يوجد حاليًا».
