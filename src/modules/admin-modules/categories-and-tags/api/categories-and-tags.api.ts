import { httpClient } from "@/shared/api/http-client";
import type {
  CateAndTagsItem,
  TabValues,
} from "../types/categories-and-tags.types";

const record = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" ? (v as Record<string, unknown>) : {};
const num = (v: unknown) => (typeof v === "number" ? v : 0);
const text = (v: unknown) => (typeof v === "string" ? v : "");

const mapItem = (raw: unknown): CateAndTagsItem => {
  const item = record(raw);
  const name = record(item.name);
  return {
    id: num(item.id),
    nameAr: text(name.ar) || text(item.displayName),
    nameEn: text(name.en),
    order: num(item.sortOrder),
    status: item.isActive ? "نشط" : "معطل",
    image: text(item.image),
    slug: text(item.slug),
  };
};

export const fetchCateAndTags = async (type: TabValues, page: number) => {
  const { data } = await httpClient.get(`/v1/admin/${type}`, {
    params: { page, perPage: 10 },
  });
  const payload = record(record(data).data);
  const pagination = record(payload.pagination);
  return {
    items: Array.isArray(payload.items) ? payload.items.map(mapItem) : [],
    total: num(pagination.total),
  };
};

export interface CateAndTagsPayload {
  nameAr: string;
  nameEn: string;
  order: number;
  status: string;
  imageFile?: File | null;
}

const formData = (v: CateAndTagsPayload, tag: boolean) => {
  const fd = new FormData();
  fd.append("name[ar]", v.nameAr);
  fd.append("name[en]", v.nameEn);
  fd.append(tag ? "sort_order" : "sortOrder", String(v.order));
  fd.append(tag ? "is_active" : "isActive", v.status === "نشط" ? "1" : "0");
  if (v.imageFile) fd.append("image", v.imageFile);
  return fd;
};

export const createTag = async (v: CateAndTagsPayload) => {
  const fd = formData(v, true);
  fd.append(
    "slug",
    v.nameEn
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-") || `tag-${Date.now()}`,
  );
  await httpClient.post("/v1/admin/tags/store", fd);
};

export const updateCateAndTag = async (
  type: TabValues,
  id: number,
  v: CateAndTagsPayload,
) => {
  if (type === "tags") {
    await httpClient.put(`/v1/admin/tags/update/${id}`, {
      name: { ar: v.nameAr, en: v.nameEn },
      sort_order: v.order,
      is_active: v.status === "نشط",
    });
    return;
  }
  await httpClient.post(
    `/v1/admin/${type}/update/${id}`,
    formData(v, false),
  );
};

export const toggleCateAndTag = async (
  type: TabValues,
  item: CateAndTagsItem,
) => {
  if (type === "tags") {
    await httpClient.patch(`/v1/admin/tags/status/${item.id}`);
    return;
  }
  await updateCateAndTag(type, item.id, {
    nameAr: item.nameAr,
    nameEn: item.nameEn,
    order: item.order,
    status: item.status === "نشط" ? "معطل" : "نشط",
  });
};
