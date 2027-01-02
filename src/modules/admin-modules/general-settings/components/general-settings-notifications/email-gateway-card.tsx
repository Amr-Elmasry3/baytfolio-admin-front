import { SettingsTextField } from "../../atoms/settings-text-field";

import { Loader2, PlugZap } from "lucide-react";
import { BtnV2 } from "@/shared/components/common";

import type { Control } from "react-hook-form";

import { notificationsCopy } from "../../constants/content-notifications-copy.constants";
import { gatewayIcon as GatewayIcon } from "../../constants/general-settings.presentation";

import type {
  GatewayInfo,
  NotificationsSettingsValues,
} from "../../types/general-settings.types";

interface EmailGatewayCardProps {
  control: Control<NotificationsSettingsValues>;
  gateway?: GatewayInfo;
  isTesting: boolean;
  onTestGateway: () => void;
}

export const EmailGatewayCard = ({
  control,
  gateway,
  isTesting,
  onTestGateway,
}: EmailGatewayCardProps) => {
  const copy = notificationsCopy.gateway;

  return (
    <section className="rounded-xl border border-border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="rounded-md border border-border bg-light-sand/30 p-2 text-primary">
            <GatewayIcon className="size-5" />
          </span>

          <div>
            <h2 className="text-base font-bold text-primary">{copy.title}</h2>

            <p className="mt-0.5 text-xs text-text-secondary">
              {gateway?.provider ?? "—"}
            </p>
          </div>
        </div>

        <span className="flex shrink-0 items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          {gateway?.connected ? copy.statusLabel : "غير متصل"}
        </span>
      </div>

      <div className="mt-5 space-y-4">
        <SettingsTextField
          control={control}
          name="smtpHost"
          label={copy.hostLabel}
        />

        <SettingsTextField
          control={control}
          name="senderIdentity"
          label={copy.senderLabel}
        />
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-xs text-text-secondary">
          {gateway?.protocol ?? "—"}
        </span>

        <BtnV2
          type="button"
          variant="none"
          onClick={onTestGateway}
          disabled={isTesting}
          className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        >
          {isTesting ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <PlugZap className="size-4" />
          )}
          {isTesting ? "جاري فحص الاتصال..." : copy.checkConnection}
        </BtnV2>
      </div>
    </section>
  );
};
