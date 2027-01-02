import { useEffect, useState } from "react";
import { useWatch, type Control } from "react-hook-form";
import { Info } from "lucide-react";

import { BtnV2 } from "@/shared/components/common";
import { SettingsSelectField } from "../../atoms/settings-select-field";
import { TemplateEditorDialog } from "./template-editor-dialog";
import { notificationsCopy } from "../../constants/content-notifications-copy.constants";

import type {
  NotificationTemplate,
  NotificationsSettingsValues,
} from "../../types/general-settings.types";

interface NotificationTemplateCardProps {
  control: Control<NotificationsSettingsValues>;
  templates: NotificationTemplate[];
  isSavingTemplate: boolean;
  onSaveTemplate: (
    template: NotificationTemplate,
    body: string,
  ) => Promise<unknown>;
  onSelectTemplate: (id: string) => void;
}

export const NotificationTemplateCard = ({
  control,
  templates,
  isSavingTemplate,
  onSaveTemplate,
  onSelectTemplate,
}: NotificationTemplateCardProps) => {
  const copy = notificationsCopy.templates;
  const selectedTemplate = useWatch({ control, name: "selectedTemplate" });
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const template =
    templates.find((item) => String(item.id) === selectedTemplate) ??
    templates[0];

  useEffect(() => {
    if (!selectedTemplate && templates[0])
      onSelectTemplate(String(templates[0].id));
  }, [selectedTemplate, templates, onSelectTemplate]);

  const templateBody = template
    ? template.emailBody.includes("<")
      ? template.emailBody
      : `<p>${template.emailBody}</p>`
    : "<p>لا يوجد حاليًا</p>";

  return (
    <section className="rounded-xl border border-border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-primary">{copy.title}</h2>
          <p className="mt-0.5 text-xs text-text-secondary">{copy.subtitle}</p>
        </div>
        <BtnV2
          type="button"
          variant="white"
          size="sm"
          disabled={!template}
          onClick={() => setIsEditorOpen(true)}
        >
          {copy.openEditor}
        </BtnV2>
      </div>

      <div className="mt-4">
        <SettingsSelectField
          control={control}
          name="selectedTemplate"
          label={copy.selectLabel}
          options={templates.map((item) => ({
            value: String(item.id),
            label: `قالب: ${item.title}`,
          }))}
        />
      </div>

      <div className="mt-4 rounded-lg border border-border bg-light-sand/20 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-xs font-semibold text-primary">
            <span className="size-2 rounded-full bg-emerald-500" />
            معاينة مظهر البريد الإلكتروني الرسمي
          </p>
          <span className="text-[11px] text-text-secondary">
            HTML5 / Responsive
          </span>
        </div>

        <div className="mt-3 rounded-lg border border-border bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
            <span className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded bg-primary text-sm font-bold text-primary-foreground">
                B
              </span>
              <span className="text-sm font-bold text-primary">
                {template?.senderName ?? "—"}
              </span>
            </span>
            <span className="text-xs text-text-secondary">
              {template?.senderEmail ?? "—"}
            </span>
          </div>

          <div
            className="mt-3 text-[13px] leading-6 text-text-secondary [&_p]:mb-2 [&_p:last-child]:mb-0"
            dangerouslySetInnerHTML={{ __html: templateBody }}
          />

          <BtnV2 type="button" size="sm" className="mt-4" disabled>
            دخول إلى لوحة إدارة المعرض
          </BtnV2>
        </div>

        <p className="mt-3 flex items-start gap-2 rounded-lg bg-badge-info-bg/60 p-3 text-[11px] leading-5 text-text-secondary">
          <Info className="mt-0.5 size-4 shrink-0 text-badge-info-fg" />
          {template?.smsBody || "—"}
        </p>
      </div>

      <div className="mt-4">
        <p className="flex items-center gap-2 text-xs text-text-secondary">
          المتغيرات المتاحة:
          <span className="font-semibold text-primary">
            {template?.variables.length ? template.variables.join("، ") : "—"}
          </span>
        </p>
      </div>

      {template ? (
        <TemplateEditorDialog
          open={isEditorOpen}
          initialContent={templateBody}
          isSaving={isSavingTemplate}
          onOpenChange={setIsEditorOpen}
          onSave={async (content) => {
            await onSaveTemplate(template, content);
          }}
        />
      ) : null}
    </section>
  );
};
