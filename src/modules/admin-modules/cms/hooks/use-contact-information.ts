import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";

import {
  fetchContactInfo,
  isCmsApiConfigured,
  updateContactInfo,
} from "../api/cms.api";
import {
  initialContactInformation,
  saveContactInformationMock,
} from "../api/contact-information.mock";
import type {
  ContactInformation,
  ContactInformationField,
  ContactInformationMeta,
} from "../types/contact-information";
import { loadCmsStorage, saveCmsStorage } from "../utils/cms-storage";

const STORAGE_KEY = "baytfolio:cms:contact-information";
const emptyMeta: ContactInformationMeta = {
  updatedAt: "",
  previewUrl: "baytfolio.com/contact",
  previewTitle: "مركز مساعدة المستثمرين",
  previewSubtitle: "نحن هنا للإجابة على استفساراتكم",
  copyright: "BaytFolio Asset Management © 2026",
  phoneCalls: { count: null, trend: "—" },
  whatsappChats: { count: null, trend: "—" },
  bannerTitle: "",
  bannerDescription: "",
};

export function useContactInformation() {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["admin-cms-contact-info"],
    queryFn: fetchContactInfo,
    enabled: isCmsApiConfigured,
  });
  const [localSaved, setLocalSaved] = useState<ContactInformation>(() =>
    loadCmsStorage(STORAGE_KEY, initialContactInformation),
  );
  const [draft, setDraft] = useState<ContactInformation | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const savedSettings = query.data?.settings ?? localSaved;
  const settings = draft ?? savedSettings;

  const saveMutation = useMutation({
    mutationFn: updateContactInfo,
    onSuccess: () => {
      setDraft(null);
      setIsSaved(true);
      toast.success("تم حفظ ونشر بيانات التواصل بنجاح");
      void queryClient.invalidateQueries({
        queryKey: ["admin-cms-contact-info"],
      });
      void queryClient.invalidateQueries({ queryKey: ["admin-cms-overview"] });
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });

  const handleSave = () => {
    if (isCmsApiConfigured) {
      saveMutation.mutate(settings);
      return;
    }
    const savedData = saveContactInformationMock(settings);
    if (!saveCmsStorage(STORAGE_KEY, savedData)) {
      toast.error("تعذر حفظ بيانات التواصل في التخزين المحلي");
      return;
    }
    setLocalSaved(savedData);
    setDraft(null);
    setIsSaved(true);
    toast.success("تم حفظ ونشر بيانات التواصل بنجاح");
  };

  return {
    settings,
    meta: query.data?.meta ?? emptyMeta,
    isSaved,
    isValid: Object.values(settings).every((value) => value.trim()),
    isDirty: JSON.stringify(settings) !== JSON.stringify(savedSettings),
    isSaving: saveMutation.isPending,
    handleChange: (field: ContactInformationField, value: string) => {
      setDraft({ ...settings, [field]: value });
      setIsSaved(false);
    },
    handleSave,
    handleReset: () => {
      setDraft(null);
      setIsSaved(false);
    },
  };
}
