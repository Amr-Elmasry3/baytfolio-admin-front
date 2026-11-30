import { CheckCircle2, Undo2 } from "lucide-react";

import { BtnV2 } from "@/shared/components/common";
import { TabsList, TabsTrigger } from "@/shared/components/ui/tabs";

import {
  generalSettingsCopy,
  generalSettingsTabs,
} from "../constants/general-settings.constants";

import type { GeneralSettingsTabKey } from "../types/general-settings.types";

interface GeneralSettingsTabsBarProps {
  activeTab: GeneralSettingsTabKey;
}

export const GeneralSettingsTabsBar = ({
  activeTab,
}: GeneralSettingsTabsBarProps) => {
  return (
    <div className="sticky top-0 z-40 bg-background pb-1">
      <TabsList className="shadow-sm sm:grid-cols-3">
        {generalSettingsTabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="w-full gap-2"
          >
            <tab.icon className="size-4" />
            {tab.label}
            {tab.showActiveDot && activeTab === tab.value && (
              <span className="size-1.5 rounded-full bg-emerald-500" />
            )}
          </TabsTrigger>
        ))}
      </TabsList>
    </div>
  );
};

interface GeneralSettingsSaveBarProps {
  activeFormId: string;
  isSaved: boolean;
  onCancelChanges: () => void;
}

export const GeneralSettingsSaveBar = ({
  activeFormId,
  isSaved,
  onCancelChanges,
}: GeneralSettingsSaveBarProps) => {
  return (
    <div className="sticky bottom-0 z-40 bg-background pt-1">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="h-7 w-1.5 rounded bg-primary" />
            <h1 className="text-[22px] font-bold leading-7 text-primary">
              {generalSettingsCopy.pageTitle}
            </h1>
            <span className="rounded border border-border bg-white px-3 py-1 text-xs font-semibold text-text-secondary">
              {generalSettingsCopy.pageBadge}
            </span>
          </div>

          <p className="text-[13px] leading-5 text-text-secondary">
            {generalSettingsCopy.pageDescription}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 max-sm:justify-end">
          <BtnV2 type="button" variant="white" onClick={onCancelChanges}>
            <Undo2 className="size-4" />
            {generalSettingsCopy.cancelChanges}
          </BtnV2>

          <BtnV2 type="submit" form={activeFormId}>
            <CheckCircle2 className="size-4" />
            {isSaved
              ? generalSettingsCopy.saved
              : generalSettingsCopy.saveChanges}
          </BtnV2>
        </div>
      </div>
    </div>
  );
};
