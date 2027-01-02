import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";
import { toast } from "@/shared/lib/toast";

import {
  fetchFaqCategories,
  fetchFaqDetails,
  fetchFaqs,
  isCmsApiConfigured,
} from "../api/cms.api";
import { useHelpCenterMutations } from "./use-help-center-mutations";
import { helpCenterQuestions } from "../api/help-center.mock";
import { helpCenterSearchParams } from "../pages/help-center-search-params";
import type {
  HelpCenterQuestion,
  HelpCenterQuestionInput,
} from "../types/help-center";
import { loadCmsStorage, saveCmsStorage } from "../utils/cms-storage";
import { filterLocalQuestions } from "../utils/help-center-local";

const STORAGE_KEY = "baytfolio:cms:help-center";

export function useHelpCenter() {
  const [localQuestions, setLocalQuestions] = useState<HelpCenterQuestion[]>(
    () => loadCmsStorage(STORAGE_KEY, helpCenterQuestions),
  );
  const [params, setSearchParams] = useQueryStates(helpCenterSearchParams);
  const { search, category, status, page: currentPage, pageSize } = params;

  const listQuery = useQuery({
    queryKey: [
      "admin-cms-faqs",
      search,
      category,
      status,
      currentPage,
      pageSize,
    ],
    queryFn: () =>
      fetchFaqs({ search, category, status, page: currentPage, pageSize }),
    enabled: isCmsApiConfigured,
  });
  const categoriesQuery = useQuery({
    queryKey: ["admin-cms-faq-categories"],
    queryFn: fetchFaqCategories,
    enabled: isCmsApiConfigured,
  });
  const categories = categoriesQuery.data ?? [];

  const filteredLocal = useMemo(
    () => filterLocalQuestions(localQuestions, search, category, status),
    [localQuestions, search, category, status],
  );

  const totalItems = isCmsApiConfigured
    ? (listQuery.data?.total ?? 0)
    : filteredLocal.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const displayPage = totalPages === 0 ? 1 : Math.min(currentPage, totalPages);
  const questions = isCmsApiConfigured
    ? (listQuery.data?.items ?? [])
    : filteredLocal.slice((displayPage - 1) * pageSize, displayPage * pageSize);

  const { saveMutation, toggleMutation } = useHelpCenterMutations(categories);

  const persistLocal = (next: HelpCenterQuestion[], message: string) => {
    if (!saveCmsStorage(STORAGE_KEY, next)) {
      toast.error("تعذر حفظ تغييرات مركز المساعدة");
      return;
    }
    setLocalQuestions(next);
    toast.success(message);
  };

  const handleSaveQuestion = async (
    data: HelpCenterQuestionInput,
    selected: HelpCenterQuestion | null,
  ): Promise<boolean> => {
    if (isCmsApiConfigured) {
      try {
        await saveMutation.mutateAsync({ data, selected });
        if (!selected) void setSearchParams({ page: 1 });
        return true;
      } catch {
        return false;
      }
    }
    if (selected) {
      persistLocal(
        localQuestions.map((item) =>
          item.id === selected.id ? { ...item, ...data } : item,
        ),
        "تم تحديث السؤال وحفظه بنجاح",
      );
    } else {
      persistLocal(
        [
          {
            id: Math.max(0, ...localQuestions.map((item) => item.id)) + 1,
            ...data,
          },
          ...localQuestions,
        ],
        "تمت إضافة السؤال وحفظه بنجاح",
      );
      void setSearchParams({ page: 1 });
    }
    return true;
  };

  const handleToggleQuestionStatus = (id: number) => {
    const question = questions.find((item) => item.id === id);
    if (isCmsApiConfigured) {
      toggleMutation.mutate({ id, active: question?.status !== "active" });
      return;
    }
    persistLocal(
      localQuestions.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "active" ? "draft" : "active" }
          : item,
      ),
      "تم تحديث حالة السؤال بنجاح",
    );
  };

  const loadQuestionDetails = async (
    question: HelpCenterQuestion,
  ): Promise<HelpCenterQuestion> =>
    isCmsApiConfigured ? fetchFaqDetails(question.id) : question;

  return {
    questions,
    categories,
    search,
    category,
    status,
    pageSize,
    displayPage,
    totalPages,
    totalItems,
    isSaving: saveMutation.isPending,
    setSearchParams,
    handleSaveQuestion,
    handleToggleQuestionStatus,
    loadQuestionDetails,
  };
}
