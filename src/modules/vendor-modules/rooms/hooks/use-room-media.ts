import type { Dispatch, SetStateAction } from "react";
import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";
import {
  deleteComponent,
  deleteRoomImage,
  setPrimaryImage,
} from "../api/room-media.api";
import type { RoomComponentItem, RoomImage } from "../types/rooms.types";

interface UseRoomMediaArgs {
  editId: string;
  images: RoomImage[];
  setImages: Dispatch<SetStateAction<RoomImage[]>>;
  setComponents: Dispatch<SetStateAction<RoomComponentItem[]>>;
}

export const useRoomMedia = ({
  editId,
  images,
  setImages,
  setComponents,
}: UseRoomMediaArgs) => {
  const addImages = (files: FileList | null) => {
    if (!files) return;
    const added = Array.from(files).map((file, i) => ({
      id: `local-${Date.now()}-${i}`,
      image: URL.createObjectURL(file),
      caption: file.name,
      isCover: images.length === 0 && i === 0,
      file,
    }));
    setImages((prev) => [...prev, ...added]);
  };

  const removeImage = async (image: RoomImage) => {
    try {
      if (editId && !image.file) await deleteRoomImage(editId, image.id);
      setImages((prev) => prev.filter((i) => i.id !== image.id));
    } catch (e) {
      toast.error(parseApiError(e).message);
    }
  };

  const makePrimary = async (image: RoomImage) => {
    try {
      if (editId && !image.file) await setPrimaryImage(editId, image.id);
      setImages((prev) =>
        prev.map((i) => ({ ...i, isCover: i.id === image.id })),
      );
    } catch (e) {
      toast.error(parseApiError(e).message);
    }
  };

  const addComponent = (component: RoomComponentItem) =>
    setComponents((prev) => [...prev, component]);

  const removeComponent = async (component: RoomComponentItem) => {
    try {
      if (editId && !component.id.startsWith("local-"))
        await deleteComponent(editId, component.id);
      setComponents((prev) => prev.filter((c) => c.id !== component.id));
    } catch (e) {
      toast.error(parseApiError(e).message);
    }
  };

  return {
    addImages,
    removeImage,
    makePrimary,
    addComponent,
    removeComponent,
  };
};
