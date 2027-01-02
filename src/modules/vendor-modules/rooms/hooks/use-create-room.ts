import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";
import {
  createRoom,
  fetchRoom,
  fetchRoomCategories,
  setRoomStatus,
  updateRoom,
} from "../api/rooms.api";
import { createComponent, uploadRoomImages } from "../api/room-media.api";
import { useRoomMedia } from "./use-room-media";
import { createRoomSteps } from "../constants/rooms.constants";
import { createRoomSchema } from "../schemas/create-room.schema";
import { createRoomParams } from "../utils/rooms-params";
import type {
  CreateRoomStepKey,
  CreateRoomValues,
  RoomComponentItem,
  RoomImage,
} from "../types/rooms.types";

const emptyValues: CreateRoomValues = {
  name: "",
  category: "",
  subcategory: "",
  sku: "",
  warranty: "",
  about: "",
  price: 0,
  discountType: "none",
  discountValue: 0,
  availability: "available",
  preparationDays: 14,
};

export const useCreateRoom = () => {
  const [params, setParams] = useQueryStates(createRoomParams);
  const editId = params.edit;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [images, setImages] = useState<RoomImage[]>([]);
  const [components, setComponents] = useState<RoomComponentItem[]>([]);
  const [saving, setSaving] = useState(false);
  const loadedRef = useRef("");
  const activeStep = params.step;
  const activeStepIndex = createRoomSteps.findIndex(
    (s) => s.value === activeStep,
  );
  const form = useForm({
    resolver: zodResolver(createRoomSchema),
    defaultValues: emptyValues,
  });
  const categoriesQuery = useQuery({
    queryKey: ["vendor-room-categories"],
    queryFn: fetchRoomCategories,
  });
  const roomQuery = useQuery({
    queryKey: ["vendor-room", editId],
    queryFn: () => fetchRoom(editId),
    enabled: Boolean(editId),
  });

  useEffect(() => {
    if (editId && roomQuery.data && loadedRef.current !== editId) {
      loadedRef.current = editId;
      form.reset({ ...emptyValues, ...roomQuery.data.values });
      setImages(roomQuery.data.images);
      setComponents(roomQuery.data.components);
    }
  }, [editId, roomQuery.data, form]);

  const onStepChange = (step: CreateRoomStepKey) => void setParams({ step });
  const onPreviousStep = () => {
    const prev = createRoomSteps[activeStepIndex - 1];
    if (prev) onStepChange(prev.value);
  };
  const onNextStep = () => {
    const next = createRoomSteps[activeStepIndex + 1];
    if (next) onStepChange(next.value);
  };

  const media = useRoomMedia({ editId, images, setImages, setComponents });

  const save = async (publish: boolean) => {
    if (!(await form.trigger())) {
      toast.error("أكمل البيانات المطلوبة أولًا");
      return;
    }
    setSaving(true);
    try {
      const values = form.getValues();
      const id = editId || (await createRoom(values));
      if (editId) await updateRoom(editId, values);
      const files = images.flatMap((i) => (i.file ? [i.file] : []));
      if (files.length && id) await uploadRoomImages(id, files);
      const fresh = components.filter((c) => c.id.startsWith("local-"));
      for (const [i, c] of fresh.entries())
        if (id) await createComponent(id, c, i);
      if (publish && id) await setRoomStatus(id, true);
      toast.success(publish ? "تم نشر الغرفة بنجاح" : "تم حفظ الغرفة بنجاح");
      void queryClient.invalidateQueries({
        queryKey: ["vendor-rooms"],
        refetchType: "all",
      });
      navigate("/vendor/rooms");
    } catch (e) {
      toast.error(parseApiError(e).message);
    } finally {
      setSaving(false);
    }
  };

  return {
    activeStep,
    activeStepIndex,
    form,
    editId,
    saving,
    images,
    components,
    categories: categoriesQuery.data ?? [],
    isLoading: Boolean(editId) && roomQuery.isLoading,
    isError: Boolean(editId) && roomQuery.isError,
    refetch: roomQuery.refetch,
    onStepChange,
    onPreviousStep,
    onNextStep,
    ...media,
    onSaveDraft: () => void save(false),
    onPublish: () => void save(true),
    onSubmit: () => void save(false),
  };
};
