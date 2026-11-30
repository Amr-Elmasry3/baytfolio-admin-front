import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { generalSettingsFormIds } from "../constants/general-settings.constants";
import { contentSettingsDefaults } from "../data/content-settings.data";
import { notificationsSettingsDefaults } from "../data/notifications-settings.data";
import { platformSettingsDefaults } from "../data/platform-settings.data";
import { contentSettingsSchema } from "../schemas/content-settings.schema";
import { notificationsSettingsSchema } from "../schemas/notifications-settings.schema";
import { platformSettingsSchema } from "../schemas/platform-settings.schema";

import type {
  ContentSettingsValues,
  GeneralSettingsTabKey,
  NotificationsSettingsValues,
  PlatformSettingsValues,
} from "../types/general-settings.types";

export const useGeneralSettings = () => {
  const [activeTab, setActiveTab] = useState<GeneralSettingsTabKey>("platform");
  const [savedTab, setSavedTab] = useState<GeneralSettingsTabKey | null>(null);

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

  const onTabChange = (value: string) => {
    setActiveTab(value as GeneralSettingsTabKey);
  };

  const onCancelChanges = () => {
    if (activeTab === "platform") platformForm.reset();
    else if (activeTab === "content") contentForm.reset();
    else notificationsForm.reset();
  };

  const onFormSaved = (tab: GeneralSettingsTabKey) => () => {
    setSavedTab(tab);
  };

  return {
    activeTab,
    savedTab,
    activeFormId: generalSettingsFormIds[activeTab],
    platformForm,
    contentForm,
    notificationsForm,
    onTabChange,
    onCancelChanges,
    onFormSaved,
  };
};
