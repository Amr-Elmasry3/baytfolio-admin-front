# Vendor Rooms

## Endpoints

- `GET /v1/vendor/rooms?page&perPage&search&categoryId&status`
- `GET /v1/vendor/categories`
- `POST /v1/vendor/rooms/store`
- `GET /v1/vendor/rooms/show/{id}`
- `PUT /v1/vendor/rooms/update/{id}`
- `PATCH /v1/vendor/rooms/status/{id}`
- `POST /v1/vendor/rooms/delete/{id}`
- `POST /v1/vendor/rooms/{id}/images` (form-data `images[]`)
- `DELETE /v1/vendor/rooms/{id}/images/{imageId}`
- `PATCH /v1/vendor/rooms/{id}/images/{imageId}/primary`
- `POST /v1/vendor/rooms/{id}/components`
- `DELETE /v1/vendor/rooms/{id}/components/{componentId}`

## Wired

- Rooms table, search, category filter from categories endpoint, status
  filter, pagination (10 per page), total results, capacity card when
  quota is returned.
- Row actions: edit (wizard prefilled from room details), publish /
  unpublish, delete.
- Create/edit wizard: basic data with real categories, image file
  selection with preview, components with attributes, price/discount/
  availability, review from entered values.
- Saving creates or updates the room, uploads selected images as
  form-data, creates new components, and publishes when requested.
  Save buttons show «جاري حفظ التعديلات...» while saving.
- Existing images can be deleted or set as primary; existing
  components can be deleted.

## UI-only / backend missing

- Subcategory filter and wizard subcategory field: options are not
  returned and the create body has no subcategory field, so the value
  is not sent.
- Availability and sort filters above the table are not sent; their
  params and values are undocumented.
- Capacity card shows «—» when quota is absent from the list response.
- Empty lists show «لا يوجد حاليًا»; absent values show «—».

- No discount: discount fields are omitted from create/update bodies;
  documented discount is type 1 (percentage). Delete sends an empty
  JSON body; publish/delete refetch the rooms list.
