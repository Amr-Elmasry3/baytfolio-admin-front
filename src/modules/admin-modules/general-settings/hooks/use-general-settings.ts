import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useQueryStates } from "nuqs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";

import { fetchGeneralSettings } from "../api/general-settings.api";
import {
  fetchDeliveries,
  fetchNotificationRules,
  fetchNotificationTemplates,
} from "../api/notifications.api";
import { useGeneralSettingsMutations } from "./use-general-settings-mutations";
import { generalSettingsFormIds } from "../constants/general-settings.constants";
import { contentSettingsDefaults } from "../data/content-settings.data";
import { notificationsSettingsDefaults } from "../data/notifications-settings.data";
import { platformSettingsDefaults } from "../data/platform-settings.data";
import { contentSettingsSchema } from "../schemas/content-settings.schema";
import { notificationsSettingsSchema } from "../schemas/notifications-settings.schema";
import { platformSettingsSchema } from "../schemas/platform-settings.schema";
import { generalSettingsParams } from "../utils/general-settings-params";

import type {
  ContentSettingsValues,
  GeneralSettingsTabKey,
  NotificationEvent,
  NotificationTemplate,
  NotificationsSettingsValues,
  PlatformSettingsValues,
} from "../types/general-settings.types";

const settingsKey = ["admin-general-settings"];

export const useGeneralSettings = () => {
  const [params, setParams] = useQueryStates(generalSettingsParams);
  const activeTab = params.tab;
  const settingsQuery = useQuery({
    queryKey: settingsKey,
    queryFn: fetchGeneralSettings,
  });
  const rulesQuery = useQuery({
    queryKey: ["admin-notification-rules"],
    queryFn: fetchNotificationRules,
  });
  const templatesQuery = useQuery({
    queryKey: ["admin-notification-templates"],
    queryFn: fetchNotificationTemplates,
  });
  const deliveriesQuery = useQuery({
    queryKey: ["admin-notification-deliveries"],
    queryFn: fetchDeliveries,
  });

  const platformForm = useForm<PlatformSettingsValues>({
    resolver: zodResolver(platformSettingsSchema),
    defaultValues: platformSettingsDefaults,
  });
  const contentForm = useForm<ContentSettingsValues>({
    resolver: zodResolver(contentSettingsSchema),
    defaultValues: contentSettingsDefaults,
  });
  const notificationsForm = useForm<NotificationsSettingsValues>({
    resolver: zodResolver(notificationsSettingsSchema),
    defaultValues: notificationsSettingsDefaults,
  });

  const hydrated = useRef(false);
  useEffect(() => {
    const data = settingsQuery.data;
    if (!data || hydrated.current) return;
    hydrated.current = true;
    platformForm.reset(data.platform);
    contentForm.reset(data.content);
    notificationsForm.reset({
      smtpHost: data.gateway.host,
      senderIdentity: `${data.gateway.senderName} <${data.gateway.senderEmail}>`,
      selectedTemplate: "",
    });
  }, [settingsQuery.data, platformForm, contentForm, notificationsForm]);

  const {
    saveMutation,
    ruleMutation,
    templateMutation,
    gatewayMutation,
    blockedKeywordsMutation,
  } = useGeneralSettingsMutations({
    platformForm,
    contentForm,
    notificationsForm,
  });

  const dirtyFields = notificationsForm.formState.dirtyFields;
  const isDirty =
    activeTab === "platform"
      ? platformForm.formState.isDirty
      : activeTab === "content"
        ? contentForm.formState.isDirty
        : Boolean(dirtyFields.smtpHost || dirtyFields.senderIdentity);

  return {
    activeTab,
    activeFormId: generalSettingsFormIds[activeTab],
    platformForm,
    contentForm,
    notificationsForm,
    data: settingsQuery.data,
    events: rulesQuery.data ?? [],
    templates: templatesQuery.data ?? [],
    deliveries: deliveriesQuery.data ?? [],
    isLoading: settingsQuery.isLoading,
    isError: settingsQuery.isError,
    isDirty,
    isSaving: saveMutation.isPending,
    isTestingGateway: gatewayMutation.isPending,
    isRefreshingDeliveries: deliveriesQuery.isFetching,
    onTabChange: (value: string) =>
      void setParams({ tab: value as GeneralSettingsTabKey }),
    onCancelChanges: () => {
      if (activeTab === "platform") platformForm.reset();
      else if (activeTab === "content") contentForm.reset();
      else notificationsForm.reset();
    },
    onSave: (tab: GeneralSettingsTabKey) => () => saveMutation.mutate(tab),
    onToggleChannel: (
      event: NotificationEvent,
      channel: keyof NotificationEvent["channels"],
    ) =>
      ruleMutation.mutate({
        ...event,
        channels: { ...event.channels, [channel]: !event.channels[channel] },
      }),
    onSaveTemplate: (template: NotificationTemplate, body: string) =>
      templateMutation.mutateAsync({ template, body }),
    isSavingTemplate: templateMutation.isPending,
    onTestGateway: () => gatewayMutation.mutate(),
    onRefreshDeliveries: () => void deliveriesQuery.refetch(),
    isBlockedKeywordsOpen: params.dialog === "blocked-keywords",
    onShowBlockedKeywords: () => void setParams({ dialog: "blocked-keywords" }),
    onBlockedKeywordsOpenChange: (open: boolean) =>
      void setParams({ dialog: open ? "blocked-keywords" : null }),
    onSaveBlockedKeywords: (keywords: string[]) =>
      blockedKeywordsMutation.mutateAsync(keywords),
    isSavingBlockedKeywords: blockedKeywordsMutation.isPending,
  };
};
