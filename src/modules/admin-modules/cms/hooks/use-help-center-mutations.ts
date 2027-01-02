import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";

import { createFaq, updateFaq, updateFaqStatus } from "../api/cms.api";
import type {
  HelpCenterCategory,
  HelpCenterQuestion,
  HelpCenterQuestionInput,
} from "../types/help-center";

export function useHelpCenterMutations(categories: HelpCenterCategory[]) {
  const queryClient = useQueryClient();
  const invalidate = () =>
    void queryClient.invalidateQueries({ queryKey: ["admin-cms-faqs"] });

  const saveMutation = useMutation({
    mutationFn: async ({
      data,
      selected,
    }: {
      data: HelpCenterQuestionInput;
      selected: HelpCenterQuestion | null;
    }) => {
      const categoryId = categories.find((c) => c.slug === data.category)?.id;
      if (!categoryId) throw new Error("اختر تصنيف السؤال");
      if (selected) await updateFaq(selected.id, data, categoryId);
      else await createFaq(data, categoryId);
    },
    onSuccess: (_data, variables) => {
      invalidate();
      toast.success(
        variables.selected
          ? "تم تحديث السؤال وحفظه بنجاح"
          : "تمت إضافة السؤال وحفظه بنجاح",
      );
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, active }: { id: number; active: boolean }) =>
      updateFaqStatus(id, active),
    onSuccess: () => {
      invalidate();
      toast.success("تم تحديث حالة السؤال بنجاح");
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });

  return { saveMutation, toggleMutation };
}
