import { httpClient } from "@/shared/api/http-client";

import type {
  DeliveryAttempt,
  DeliveryChannel,
  NotificationEvent,
  NotificationTemplate,
} from "../types/general-settings.types";

type Rec = Record<string, unknown>;
const rec = (v: unknown): Rec =>
  typeof v === "object" && v !== null ? (v as Rec) : {};
const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" ? v : 0);
const bool = (v: unknown) => v === true;
const list = (data: unknown): unknown[] => {
  const d = rec(data).data;
  return Array.isArray(d) ? d : [];
};

// Live-verified 2027-01-02: rules/templates/deliveries return real data,
// rule and template updates accept same values, test-gateway succeeds.
export const fetchNotificationRules = async (): Promise<
  NotificationEvent[]
> => {
  const { data } = await httpClient.get(
    "/v1/admin/settings/notifications/rules",
  );
  return list(data).map((raw) => {
    const item = rec(raw);
    return {
      id: num(item.id),
      key: str(item.eventKey),
      title: str(item.title) || "—",
      description: str(item.description) || "—",
      channels: {
        push: bool(item.pushEnabled),
        email: bool(item.emailEnabled),
        sms: bool(item.smsEnabled),
      },
      recipientsTitle: str(item.recipients) || "—",
      recipientsDetail: str(item.recipientSubtitle) || "—",
      status: bool(item.isActive) ? "نشط" : "غير نشط",
      isActive: bool(item.isActive),
    };
  });
};

export const updateNotificationRule = async (event: NotificationEvent) => {
  await httpClient.put(`/v1/admin/settings/notifications/rules/${event.id}`, {
    pushEnabled: event.channels.push,
    emailEnabled: event.channels.email,
    smsEnabled: event.channels.sms,
    recipients: event.recipientsTitle,
    recipientSubtitle: event.recipientsDetail,
    isActive: event.isActive,
  });
};

export const fetchNotificationTemplates = async (): Promise<
  NotificationTemplate[]
> => {
  const { data } = await httpClient.get(
    "/v1/admin/settings/notifications/templates",
  );
  return list(data).map((raw) => {
    const item = rec(raw);
    return {
      id: num(item.id),
      key: str(item.key),
      title: str(item.title) || "—",
      titleAr: str(rec(item.titleTranslations).ar),
      titleEn: str(rec(item.titleTranslations).en),
      subjectAr: str(rec(item.subjectTranslations).ar),
      subjectEn: str(rec(item.subjectTranslations).en),
      emailBody: str(item.emailBody),
      smsBody: str(item.smsBody),
      senderName: str(item.senderName) || "—",
      senderEmail: str(item.senderEmail) || "—",
      variables: Array.isArray(item.availableVariables)
        ? item.availableVariables.map(str).filter(Boolean)
        : [],
      isActive: bool(item.isActive),
    };
  });
};

export const updateNotificationTemplate = async (
  template: NotificationTemplate,
  emailBody: string,
) => {
  await httpClient.put(
    `/v1/admin/settings/notifications/templates/${template.id}`,
    {
      title: { ar: template.titleAr, en: template.titleEn },
      subject: { ar: template.subjectAr, en: template.subjectEn },
      emailBody,
      smsBody: template.smsBody,
      senderName: template.senderName,
      senderEmail: template.senderEmail,
      isActive: template.isActive,
    },
  );
};

export const fetchDeliveries = async (): Promise<DeliveryAttempt[]> => {
  const { data } = await httpClient.get(
    "/v1/admin/settings/notifications/deliveries",
    { params: { page: 1, perPage: 10 } },
  );
  const items = rec(rec(data).data).items;
  return Array.isArray(items)
    ? items.map((raw) => {
        const item = rec(raw);
        const channel = str(item.channel);
        return {
          key: String(item.id ?? ""),
          channel: (["email", "sms", "push"].includes(channel)
            ? channel
            : "email") as DeliveryChannel,
          title: str(item.title) || "—",
          meta: str(item.subtitle) || "—",
          recipient: str(item.recipient) || "—",
          statusLabel: str(item.statusLabel) || "—",
          timeAgo: str(item.relativeTime) || "—",
        };
      })
    : [];
};

export const testGateway = async () => {
  await httpClient.post("/v1/admin/settings/notifications/test-gateway", {});
};
