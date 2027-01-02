import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";

import {
  fetchPrivacyPolicy,
  isCmsApiConfigured,
  savePrivacyPolicy,
} from "../api/cms.api";
import {
  initialPrivacyPolicy,
  savePrivacyPolicyMock,
} from "../api/privacy-policy.mock";
import { privacyPolicySectionFields } from "../constants/privacy-policy.constants";
import type { PrivacyPolicyLanguage } from "../types/privacy-policy";
import { loadCmsStorage, saveCmsStorage } from "../utils/cms-storage";
import { clonePrivacyPolicy } from "../utils/privacy-policy.utils";

const STORAGE_KEY = "baytfolio:cms:privacy-policy";

export function usePrivacyPolicy() {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["admin-cms-privacy-policy"],
    queryFn: fetchPrivacyPolicy,
    enabled: isCmsApiConfigured,
  });
  const [localSaved, setLocalSaved] = useState(() =>
    clonePrivacyPolicy(loadCmsStorage(STORAGE_KEY, initialPrivacyPolicy)),
  );
  const [draft, setDraft] = useState<typeof localSaved | null>(null);
  const [language, setLanguage] = useState<PrivacyPolicyLanguage>("ar");
  const [isSaved, setIsSaved] = useState(false);
  const saved = query.data ?? localSaved;
  const policy = draft ?? saved;

  const saveMutation = useMutation({
    mutationFn: savePrivacyPolicy,
    onSuccess: () => {
      setDraft(null);
      setIsSaved(true);
      toast.success("تم حفظ ونشر سياسة الخصوصية بنجاح");
      void queryClient.invalidateQueries({
        queryKey: ["admin-cms-privacy-policy"],
      });
      void queryClient.invalidateQueries({ queryKey: ["admin-cms-overview"] });
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });

  const handleSave = () => {
    if (isCmsApiConfigured) {
      saveMutation.mutate(policy);
      return;
    }
    const savedData = savePrivacyPolicyMock(policy);
    if (!saveCmsStorage(STORAGE_KEY, savedData)) {
      toast.error("تعذر حفظ سياسة الخصوصية في التخزين المحلي");
      return;
    }
    setLocalSaved(clonePrivacyPolicy(savedData));
    setDraft(null);
    setIsSaved(true);
    toast.success("تم حفظ ونشر سياسة الخصوصية بنجاح");
  };

  return {
    policy,
    language,
    setLanguage,
    isArabic: language === "ar",
    fields: privacyPolicySectionFields[language],
    isSaved,
    isDirty: JSON.stringify(policy) !== JSON.stringify(saved),
    isSaving: saveMutation.isPending,
    handleSectionChange: (
      sectionId: number,
      field: "titleAr" | "titleEn" | "contentAr" | "contentEn",
      value: string,
    ) => {
      setDraft({
        ...policy,
        sections: policy.sections.map((section) =>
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
