import { Tabs, TabsContent } from "@/shared/components/ui/tabs";

import { ContentSettingsForm } from "../components/content-settings-form";
import { GeneralSettingsHeader } from "../components/general-settings-header";
import { NotificationsSettingsForm } from "../components/notifications-settings-form";
import { PlatformSettingsForm } from "../components/platform-settings-form";
import { useGeneralSettings } from "../hooks/use-general-settings";

export const GeneralSettingsPage = () => {
  const settings = useGeneralSettings();

  return (
    <div className="general-settings-page">
      <Tabs
        value={settings.activeTab}
        onValueChange={settings.onTabChange}
        className="gap-4"
      >
        <GeneralSettingsHeader
          activeTab={settings.activeTab}
          activeFormId={settings.activeFormId}
          isSaved={settings.savedTab === settings.activeTab}
          onCancelChanges={settings.onCancelChanges}
        />

        <TabsContent value="platform">
          <PlatformSettingsForm
            form={settings.platformForm}
            onSaved={settings.onFormSaved("platform")}
          />
        </TabsContent>

        <TabsContent value="content">
          <ContentSettingsForm
            form={settings.contentForm}
            onSaved={settings.onFormSaved("content")}
          />
        </TabsContent>

        <TabsContent value="notifications">
          <NotificationsSettingsForm
            form={settings.notificationsForm}
            onSaved={settings.onFormSaved("notifications")}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};
