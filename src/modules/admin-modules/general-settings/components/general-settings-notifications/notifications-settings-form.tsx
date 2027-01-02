import { DeliveryMonitorCard } from "./delivery-monitor-card";
import { EmailGatewayCard } from "./email-gateway-card";
import { NotificationEventsTable } from "./notification-events-table";
import { NotificationTemplateCard } from "./notification-template-card";

import type { UseFormReturn } from "react-hook-form";

import { generalSettingsFormIds } from "../../constants/general-settings.constants";

import type {
  DeliveryAttempt,
  GatewayInfo,
  NotificationEvent,
  NotificationTemplate,
  NotificationsSettingsValues,
} from "../../types/general-settings.types";

interface NotificationsSettingsFormProps {
  form: UseFormReturn<NotificationsSettingsValues>;
  onSaved: () => void;
  gateway?: GatewayInfo;
  events: NotificationEvent[];
  templates: NotificationTemplate[];
  deliveries: DeliveryAttempt[];
  isTestingGateway: boolean;
  isSavingTemplate: boolean;
  isRefreshingDeliveries: boolean;
  onTestGateway: () => void;
  onToggleChannel: (
    event: NotificationEvent,
    channel: keyof NotificationEvent["channels"],
  ) => void;
  onSaveTemplate: (
    template: NotificationTemplate,
    body: string,
  ) => Promise<unknown>;
  onRefreshDeliveries: () => void;
}

export const NotificationsSettingsForm = (
  props: NotificationsSettingsFormProps,
) => {
  const { form, onSaved } = props;
  return (
    <form
      id={generalSettingsFormIds.notifications}
      onSubmit={form.handleSubmit(onSaved)}
      className="space-y-4"
    >
      <EmailGatewayCard
        control={form.control}
        gateway={props.gateway}
        isTesting={props.isTestingGateway}
        onTestGateway={props.onTestGateway}
      />

      <NotificationEventsTable
        events={props.events}
        onToggleChannel={props.onToggleChannel}
      />

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <NotificationTemplateCard
          control={form.control}
          templates={props.templates}
          isSavingTemplate={props.isSavingTemplate}
          onSaveTemplate={props.onSaveTemplate}
          onSelectTemplate={(id) =>
            form.setValue("selectedTemplate", id, { shouldDirty: false })
          }
        />

        <DeliveryMonitorCard
          attempts={props.deliveries}
          isRefreshing={props.isRefreshingDeliveries}
          onRefresh={props.onRefreshDeliveries}
        />
      </div>
    </form>
  );
};
