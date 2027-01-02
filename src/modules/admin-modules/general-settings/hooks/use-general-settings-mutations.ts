import { useMutation, useQueryClient } from "@tanstack/react-query";

import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";

import {
  updateBlockedKeywords,
  updateContentSettings,
  updateGatewaySettings,
  updatePlatformSettings,
} from "../api/general-settings.api";
import {
  testGateway,
  updateNotificationRule,
  updateNotificationTemplate,
} from "../api/notifications.api";

import type { UseFormReturn } from "react-hook-form";
import type {
  ContentSettingsValues,
  GeneralSettingsTabKey,
  NotificationTemplate,
  NotificationsSettingsValues,
  PlatformSettingsValues,
} from "../types/general-settings.types";

interface Forms {
  platformForm: UseFormReturn<PlatformSettingsValues>;
  contentForm: UseFormReturn<ContentSettingsValues>;
  notificationsForm: UseFormReturn<NotificationsSettingsValues>;
}

export const useGeneralSettingsMutations = (forms: Forms) => {
  const queryClient = useQueryClient();
  const { platformForm, contentForm, notificationsForm } = forms;
  const invalidate = (key: string[]) =>
    void queryClient.invalidateQueries({ queryKey: key });
  const onError = (error: unknown) => toast.error(parseApiError(error).message);

  const saveMutation = useMutation({
    mutationFn: async (tab: GeneralSettingsTabKey) => {
      if (tab === "platform")
        await updatePlatformSettings(platformForm.getValues());
      else if (tab === "content")
        await updateContentSettings(contentForm.getValues());
      else await updateGatewaySettings(notificationsForm.getValues());
    },
    onSuccess: (_data, tab) => {
      const form =
        tab === "platform"
          ? platformForm
          : tab === "content"
            ? contentForm
            : notificationsForm;
      form.reset(form.getValues());
      toast.success("تم حفظ التعديلات بنجاح");
      invalidate(["admin-general-settings"]);
    },
    onError,
  });

  const ruleMutation = useMutation({
    mutationFn: updateNotificationRule,
    onSuccess: () => {
      toast.success("تم تحديث قاعدة الإشعار بنجاح");
      invalidate(["admin-notification-rules"]);
    },
    onError,
  });
  const templateMutation = useMutation({
    mutationFn: ({
      template,
      body,
    }: {
      template: NotificationTemplate;
      body: string;
    }) => updateNotificationTemplate(template, body),
    onSuccess: () => {
      toast.success("تم حفظ نص القالب بنجاح");
      invalidate(["admin-notification-templates"]);
    },
    onError,
  });
  const blockedKeywordsMutation = useMutation({
    mutationFn: updateBlockedKeywords,
    onSuccess: () => {
      toast.success("تم حفظ الكلمات المحظورة بنجاح");
      invalidate(["admin-general-settings"]);
    },
    onError,
  });
  const gatewayMutation = useMutation({
    mutationFn: testGateway,
    onSuccess: () => toast.success("الاتصال ببوابة البريد يعمل بنجاح"),
    onError,
  });

  return {
    saveMutation,
    ruleMutation,
    templateMutation,
    gatewayMutation,
    blockedKeywordsMutation,
  };
};
