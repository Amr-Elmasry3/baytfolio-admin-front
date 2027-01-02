# Admin CMS (إدارة المحتوى)

## Endpoints (live-tested 2027-01-02)

- `GET /v1/admin/cms/faqs` — `items` + `pagination`, no `kpis`/`filters`.
  Live: `search`, `category=<slug>`, `status=1|0`, `page`/`perPage` filter;
  `categoryId` is ignored. List items carry id, order code, question
  ar/en, category name + slug, and status object; answers come from
  details.
- `GET /v1/admin/cms/faqs/categories` — id, name, slug (7 categories).
- `GET /v1/admin/cms/faqs/{id}` — category id/name/slug, question and
  answer ar/en, order, status. Wrong id 404.
- `POST /v1/admin/cms/faqs/store` — empty body 422 (categoryId,
  questionAr, answerAr required); actual create not executed live
  (no delete endpoint to undo it).
- `PUT /v1/admin/cms/faqs/update/{id}` — same-values update 200.
- `PATCH /v1/admin/cms/faqs/status/{id}` — `{status:0|1}` tested and
  restored to active.
- `GET /v1/admin/cms/contact-info` — phone, whatsapp, email,
  workingHours, preview (clientUrl, header title/subtitle, copyright),
  stats (phone calls / WhatsApp chats with trends), security banner,
  updatedAt.
- `PUT /v1/admin/cms/contact-info/update` — same-values update 200.
- `GET /v1/admin/cms/pages`, `GET /v1/admin/cms/pages/privacy-policy`
  (5 sections ar/en), `GET /v1/admin/cms/pages/terms-and-conditions`
  (6 sections ar/en) — title ar/en, documentCode, lastUpdatedDate,
  sections {ar,en} with order/title/content, status object.
- `PUT /v1/admin/cms/pages/update/{slug}` — same-values update 200 for
  both pages.
- `PATCH /v1/admin/cms/pages/status/{slug}` — `{status:0|1}` tested and
  restored to active for both pages; the design has no status toggle,
  so it is not wired.

## Wired

- Overview cards: published-questions count (active FAQs total),
  FAQ categories, contact info, legal status label and last-updated
  date for privacy/terms.
- Help center: table with real order code, search, category filter
  (real categories), status filter (all/active/draft), pagination
  default 10, add question, edit question (details fetched on open),
  activate/deactivate. Save button disabled at reduced opacity until
  a value changes on edit, with «جاري حفظ التعديلات...» while saving.
- Contact information: form, live preview (url, hero title/subtitle,
  copyright), stats counts/trends, security banner, last-updated date,
  save with dirty/loading state.
- Privacy policy and terms: document code, real status label,
  sections ar/en editing, last-updated date, save with dirty/loading
  state. Save sends title/document code/status preserved and today's
  date as lastUpdatedDate.
- Empty returned lists show «لا يوجد حاليًا»; absent values «—».

## UI only

- Legal compliance scope on overview cards shows «—»: not returned.
- Privacy section labels and terms section labels/descriptions/notes
  show «—»: only section title and content are returned.
- Published languages on overview cards are derived from the returned
  ar/en section lists; no explicit language values are returned.
