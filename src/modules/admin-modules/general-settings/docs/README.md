# الإعدادات العامة

## Endpoints

- `GET /v1/admin/settings`
- `PUT /v1/admin/settings/update`
- `GET /v1/admin/settings/notifications/rules`
- `PUT /v1/admin/settings/notifications/rules/{id}`
- `GET /v1/admin/settings/notifications/templates`
- `PUT /v1/admin/settings/notifications/templates/{id}`
- `GET /v1/admin/settings/notifications/deliveries`
- `POST /v1/admin/settings/notifications/test-gateway`

## Wired

- Platform tab: name (ar/en), official email, currency, language,
  contract months, renewal alert days, daily promotion price, admin
  review and vendor registration toggles; save via settings update.
- Content tab: room/bundle/media/governance settings, compliance ring
  and standard-size card from `contentCompliance`, blocked-keywords
  count and editable list dialog (add/remove words, saved separately
  via settings update with `blockedKeywords` only); save via settings
  update.
- Notifications tab: mail gateway host/sender/provider/status/protocol,
  test-gateway button, event rules table with clickable channel toggles
  saved per rule, templates select/preview/editor saved per template,
  delivery monitor with refresh.
- Save bar: disabled at reduced opacity until the active tab changes,
  «جاري حفظ التعديلات...» while saving; cancel resets to saved values.
  Template editor save is likewise disabled until the body changes.

## Empty / absent

- Empty rules/templates/deliveries lists show «لا يوجد حاليًا».
- Absent scalar values show «—» (gateway provider/protocol, compliance
  subtitle, template sender/variables).

## Backend missing

- Settings update body documents platform fields only; content and mail
  fields are returned but undocumented in the update body.
- Option values (currency, language, bundle/watermark policies,
  publishing mode, image formats) are not returned in the response.
- Blocked keywords field is undocumented in the settings update body.
- Compliance subtitle text is not returned.
- Deliveries pagination params are undocumented.
