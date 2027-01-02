import { httpClient } from "@/shared/api/http-client";
import type { RoomComponentItem } from "../types/rooms.types";

export const uploadRoomImages = async (id: string, files: File[]) => {
  const form = new FormData();
  files.forEach((f) => form.append("images[]", f));
  await httpClient.post(`/v1/vendor/rooms/${id}/images`, form);
};

export const deleteRoomImage = async (id: string, imageId: string) => {
  await httpClient.delete(`/v1/vendor/rooms/${id}/images/${imageId}`);
};

export const setPrimaryImage = async (id: string, imageId: string) => {
  await httpClient.patch(`/v1/vendor/rooms/${id}/images/${imageId}/primary`);
};

export const createComponent = async (
  id: string,
  c: RoomComponentItem,
  index: number,
) => {
  await httpClient.post(`/v1/vendor/rooms/${id}/components`, {
    name: c.name,
    quantity: c.quantity,
    description: c.description || undefined,
    sort_order: index + 1,
    attributes: (c.rawAttributes ?? []).map((a, i) => ({
      name: a.name,
      value: a.value,
      unit: a.unit || null,
      sort_order: i + 1,
    })),
  });
};

export const deleteComponent = async (id: string, componentId: string) => {
  await httpClient.delete(`/v1/vendor/rooms/${id}/components/${componentId}`);
};
