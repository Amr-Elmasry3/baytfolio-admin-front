# Admin Dashboard (نظرة عامة) — API wiring

## Endpoint

`GET /v1/admin/dashboard?period=this_month` by default, and
`GET /v1/admin/dashboard?period=custom&startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`
for the custom tab, via the shared axios client (`withCredentials`,
`Accept-Language: ar`, base from `VITE_API_URL` in `.env.local`).

- UI period tabs (nuqs `?period=`): اليوم (`today`) and آخر 7 أيام
  (`last-7-days`) stay on mock data because the backend returns 422 for
  them; هذا الشهر (`this-month` → `this_month`, the default) and مخصص
  (`custom` with `startDate`/`endDate`) are wired to real data.
- The refresh button re-fetches the endpoint. Loading shows skeletons;
  a failed request shows an Arabic error with retry.

## Wired from the response

- `summary`: the six stat cards (مستخدمون جدد، معارض جديدة، غرف منشورة،
  باقات منشورة، تقييمات منشورة، ترويجات بدأت) with growth/trend.
- `activityChart`: نمو المحتوى weekly rooms/packages chart.
- `commercial`: contract card rows (عقود نشطة، عقود قريبة من الانتهاء،
  طلبات توثيق وقيمتها، ترويجات وقيمتها) and إجمالي قيمة العقود footer.
- `topShowrooms`: أكثر المعارض نشاطًا (name, city, rooms/packages counts).
- `expiringContracts`: العقود القريبة من الانتهاء (showroom, end date,
  days remaining).

## Still mock (no returned data)

Blocks with no data in the response stay visible exactly as designed on
mock data, never hidden or removed:

- حالة المعارض distribution (نشطة / قيد التفعيل / موقوفة / مغلقة).
- حالة العقود distribution beyond the commercial counts above
  (سارية / منتهية / معلقة breakdown).
- يحتاج إلى إجراء فوري counters.
- العناصر ذات الأولوية table.
- سجل النشاط الأخير (not wired to audit-logs).
- اليوم and آخر 7 أيام period tabs (whole page mock).

## Empty states

When the endpoint returns an empty list (e.g. no expiring contracts or
no top showrooms), the card stays in place and shows «لا يوجد حاليًا»
instead of mock data.

## Backend missing

- `period=today` and `period=last_7_days` support (currently 422).
- Showroom-status and contract-status distributions.
- Needs-attention counters and priority-items data.
- Recent-activity data in this response (or approval to use audit-logs).
