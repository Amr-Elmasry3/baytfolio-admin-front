import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { parseApiError } from "@/shared/api/api-error";
import {
  createTag,
  fetchCateAndTags,
  toggleCateAndTag,
  updateCateAndTag,
  type CateAndTagsPayload,
} from "../api/categories-and-tags.api";
import type {
  CateAndTagsItem,
  TabValues,
} from "../types/categories-and-tags.types";

export const useCateAndTagsList = (type: TabValues, page: number) =>
  useQuery({
    queryKey: ["admin", type, page],
    queryFn: () => fetchCateAndTags(type, page),
  });

export const useCateAndTagsMutations = (type: TabValues) => {
  const queryClient = useQueryClient();
  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: ["admin", type] });
  const onError = (error: unknown) => toast.error(parseApiError(error).message);

  const save = useMutation({
    mutationFn: async ({
      item,
      values,
    }: {
      item?: CateAndTagsItem;
      values: CateAndTagsPayload;
    }) => {
      if (item) return updateCateAndTag(type, item.id, values);
      if (type === "tags") return createTag(values);
      throw new Error("unavailable");
    },
    onSuccess: async () => {
      await invalidate();
      toast.success("تم الحفظ بنجاح");
    },
    onError: (error) => {
      if (error instanceof Error && error.message === "unavailable") {
        toast.info("إضافة تصنيف جديد غير متاح حاليًا");
        return;
      }
      onError(error);
    },
  });

  const toggle = useMutation({
    mutationFn: (item: CateAndTagsItem) => toggleCateAndTag(type, item),
    onSuccess: async (_data, item) => {
      await invalidate();
      toast.success(
        item.status === "نشط" ? "تم الإيقاف بنجاح" : "تم التفعيل بنجاح",
      );
    },
    onError,
  });

  return { save, toggle };
};
