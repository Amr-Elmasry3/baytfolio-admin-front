import { Tabs, TabsContent } from "@/shared/components/ui/tabs";

import { ContentSettingsForm } from "../components/general-settings-content/content-settings-form";
import { GeneralSettingsTabsBar } from "../components/general-settings-tabs-bar";
import { NotificationsSettingsForm } from "../components/general-settings-notifications/notifications-settings-form";
import { PlatformSettingsForm } from "../components/general-settings-platform/platform-settings-form";
import { GeneralSettingsSaveBar } from "../components/general-settings-savd-bar";
import { useGeneralSettings } from "../hooks/use-general-settings";

export const GeneralSettingsPage = () => {
  const settings = useGeneralSettings();

  if (settings.isLoading) {
    return <p className="py-16 text-center text-sm">جاري التحميل...</p>;
  }
  if (settings.isError) {
    return (
      <p className="py-16 text-center text-sm">
        تعذر تحميل الإعدادات، حاول مرة أخرى لاحقًا
      </p>
    );
  }

  return (
    <div className="general-settings-page">
      <Tabs
        value={settings.activeTab}
        onValueChange={settings.onTabChange}
        className="gap-4"
      >
        <GeneralSettingsTabsBar activeTab={settings.activeTab} />

        <TabsContent value="platform">
          <PlatformSettingsForm
            form={settings.platformForm}
            onSaved={settings.onSave("platform")}
          />
        </TabsContent>

        <TabsContent value="content">
          <ContentSettingsForm
            form={settings.contentForm}
            onSaved={settings.onSave("content")}
            standards={settings.data?.standards}
            blockedKeywords={settings.data?.blockedKeywords ?? []}
            isBlockedKeywordsOpen={settings.isBlockedKeywordsOpen}
            onShowBlockedKeywords={settings.onShowBlockedKeywords}
            onBlockedKeywordsOpenChange={settings.onBlockedKeywordsOpenChange}
            onSaveBlockedKeywords={settings.onSaveBlockedKeywords}
            isSavingBlockedKeywords={settings.isSavingBlockedKeywords}
          />
        </TabsContent>

        <TabsContent value="notifications">
          <NotificationsSettingsForm
            form={settings.notificationsForm}
            onSaved={settings.onSave("notifications")}
            gateway={settings.data?.gateway}
            events={settings.events}
            templates={settings.templates}
            deliveries={settings.deliveries}
            isTestingGateway={settings.isTestingGateway}
            isSavingTemplate={settings.isSavingTemplate}
            isRefreshingDeliveries={settings.isRefreshingDeliveries}
            onTestGateway={settings.onTestGateway}
            onToggleChannel={settings.onToggleChannel}
            onSaveTemplate={settings.onSaveTemplate}
            onRefreshDeliveries={settings.onRefreshDeliveries}
          />
        </TabsContent>

        <GeneralSettingsSaveBar
          activeFormId={settings.activeFormId}
          isDirty={settings.isDirty}
          isSaving={settings.isSaving}
          onCancelChanges={settings.onCancelChanges}
        />
      </Tabs>
    </div>
  );
};
