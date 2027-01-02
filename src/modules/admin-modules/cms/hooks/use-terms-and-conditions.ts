import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";

import { fetchTerms, isCmsApiConfigured, saveTerms } from "../api/cms.api";
import {
  initialTermsAndConditions,
  saveTermsAndConditionsMock,
} from "../api/terms-and-conditions.mock";
import { termsSectionFields } from "../constants/terms-and-conditions.constants";
import type { TermsLanguage } from "../types/terms-and-conditions";
import { loadCmsStorage, saveCmsStorage } from "../utils/cms-storage";
import { cloneTerms } from "../utils/terms-and-conditions.utils";

const STORAGE_KEY = "baytfolio:cms:terms-and-conditions";

export function useTermsAndConditions() {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["admin-cms-terms-and-conditions"],
    queryFn: fetchTerms,
    enabled: isCmsApiConfigured,
  });
  const [localSaved, setLocalSaved] = useState(() =>
    cloneTerms(loadCmsStorage(STORAGE_KEY, initialTermsAndConditions)),
  );
  const [draft, setDraft] = useState<typeof localSaved | null>(null);
  const [language, setLanguage] = useState<TermsLanguage>("ar");
  const [isSaved, setIsSaved] = useState(false);
  const saved = query.data ?? localSaved;
  const terms = draft ?? saved;

  const saveMutation = useMutation({
    mutationFn: saveTerms,
    onSuccess: () => {
      setDraft(null);
      setIsSaved(true);
      toast.success("تم حفظ ونشر الشروط والأحكام بنجاح");
      void queryClient.invalidateQueries({
        queryKey: ["admin-cms-terms-and-conditions"],
      });
      void queryClient.invalidateQueries({ queryKey: ["admin-cms-overview"] });
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });

  const handleSave = () => {
    if (isCmsApiConfigured) {
      saveMutation.mutate(terms);
      return;
    }
    const savedData = saveTermsAndConditionsMock(terms);
    if (!saveCmsStorage(STORAGE_KEY, savedData)) {
      toast.error("تعذر حفظ الشروط والأحكام في التخزين المحلي");
      return;
    }
    setLocalSaved(cloneTerms(savedData));
    setDraft(null);
    setIsSaved(true);
    toast.success("تم حفظ ونشر الشروط والأحكام بنجاح");
  };

  return {
    terms,
    language,
    setLanguage,
    isArabic: language === "ar",
    fields: termsSectionFields[language],
    isSaved,
    isDirty: JSON.stringify(terms) !== JSON.stringify(saved),
    isSaving: saveMutation.isPending,
    handleSectionChange: (
      sectionId: number,
      field: "titleAr" | "titleEn" | "contentAr" | "contentEn",
      value: string,
    ) => {
      setDraft({
        ...terms,
        sections: terms.sections.map((section) =>
          section.id === sectionId ? { ...section, [field]: value } : section,
        ),
      });
      setIsSaved(false);
    },
    handleSave,
    handleReset: () => {
      setDraft(null);
      setIsSaved(false);
    },
  };
}
