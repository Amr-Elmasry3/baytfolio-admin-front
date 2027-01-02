import { httpClient } from "@/shared/api/http-client";
import type {
  CreateRoomValues,
  RoomComponentItem,
  RoomImage,
  RoomListItem,
  SelectOption,
} from "../types/rooms.types";

import {
  itemsOf,
  list,
  mapRoom,
  num,
  payload,
  pick,
  rec,
  roomImage,
  component,
  text,
} from "../utils/room-mappers";

export interface RoomsResult {
  rooms: RoomListItem[];
  total: number;
  capacityUsed: number | null;
  capacityTotal: number | null;
}

export const fetchRooms = async (params: {
  page: number;
  search: string;
  category: string;
  status: string;
}): Promise<RoomsResult> => {
  const query: Record<string, string | number> = {
    page: params.page,
    perPage: 10,
  };
  if (params.search) query.search = params.search;
  if (params.category !== "all") query.categoryId = params.category;
  if (params.status !== "all")
    query.status = params.status === "published" ? 1 : 0;
  const { data } = await httpClient.get("/v1/vendor/rooms", { params: query });
  const p = payload(data);
  const pagination = rec(p.pagination);
  const quota = rec(rec(p.quota).rooms ?? p.quota);
  const rooms = itemsOf(p).map(mapRoom);
  return {
    rooms,
    total: num(pick(pagination, ["total"])) ?? num(p.total) ?? rooms.length,
    capacityUsed: num(pick(quota, ["used", "current"])),
    capacityTotal: num(pick(quota, ["max", "total", "limit"])),
  };
};

export const fetchRoomCategories = async (): Promise<SelectOption[]> => {
  const { data } = await httpClient.get("/v1/vendor/categories");
  const p = payload(data);
  const raw = Array.isArray(rec(data).data) ? list(rec(data).data) : itemsOf(p);
  return raw
    .map((v) => {
      const o = rec(v);
      return { value: text(o.id), label: text(o.name) || "—" };
    })
    .filter((o) => o.value);
};

export interface RoomDetails {
  values: Partial<CreateRoomValues>;
  images: RoomImage[];
  components: RoomComponentItem[];
}

export const fetchRoom = async (id: string): Promise<RoomDetails> => {
  const { data } = await httpClient.get(`/v1/vendor/rooms/show/${id}`);
  const p = payload(data);
  const room = rec(p.room ?? p);
  const discountType = num(pick(room, ["discountType", "discount_type"]));
  return {
    values: {
      name: text(room.name),
      category: text(
        pick(room, ["categoryId", "category_id"]) ?? rec(room.category).id,
      ),
      sku: text(room.sku),
      warranty: text(room.warranty),
      about: text(pick(room, ["description", "about"])),
      price: num(room.price) ?? 0,
      discountType:
        discountType === 1
          ? "percentage"
          : discountType === 2
            ? "fixed"
            : "none",
      discountValue: num(pick(room, ["discountValue", "discount_value"])) ?? 0,
      availability:
        num(pick(room, ["availabilityStatus", "availability_status"])) === 0
          ? "unavailable"
          : "available",
      preparationDays:
        num(pick(room, ["preparationDays", "preparation_days"])) ?? 1,
    },
    images: list(room.images)
      .map(roomImage)
      .filter((i) => i.image),
    components: list(room.components).map(component),
  };
};

const roomBody = (v: CreateRoomValues) => ({
  categoryId: Number(v.category) || v.category,
  name: v.name,
  sku: v.sku || undefined,
  warranty: v.warranty,
  description: v.about,
  price: v.price,
  // No discount: omit both fields; documented body only shows a real
  // discount (type 1 = percentage, value 10) and 0/0 is rejected.
  ...(v.discountType === "none"
    ? {}
    : {
        discountType: v.discountType === "percentage" ? 1 : 2,
        discountValue: v.discountValue,
        discount_value: v.discountValue,
      }),
  availabilityStatus: v.availability === "available" ? 1 : 0,
  preparationDays: v.preparationDays,
});

export const createRoom = async (v: CreateRoomValues): Promise<string> => {
  const { data } = await httpClient.post("/v1/vendor/rooms/store", {
    ...roomBody(v),
    currentStep: 4,
  });
  const p = payload(data);
  return text(rec(p.room ?? p).id);
};

export const updateRoom = async (id: string, v: CreateRoomValues) => {
  await httpClient.put(`/v1/vendor/rooms/update/${id}`, roomBody(v));
};

export const setRoomStatus = async (id: string, published: boolean) => {
  await httpClient.patch(`/v1/vendor/rooms/status/${id}`, {
    status: published ? 1 : 0,
  });
};

export const deleteRoom = async (id: string) => {
  await httpClient.post(`/v1/vendor/rooms/delete/${id}`, {});
};
