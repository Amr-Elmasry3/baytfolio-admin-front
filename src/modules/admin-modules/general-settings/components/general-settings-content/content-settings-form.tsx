import { ContentGovernanceSection } from "./content-governance-section";
import { RoomPolicySection } from "./room-policy-section";
import { BundlePolicySection } from "./bundle-policy-section";
import { MediaSpecsSection } from "./media-specs-section";
import { ContentSideColumn } from "./content-side-column";

import type { UseFormReturn } from "react-hook-form";

import { generalSettingsFormIds } from "../../constants/general-settings.constants";

import type {
  ContentSettingsValues,
  ContentStandards,
} from "../../types/general-settings.types";

interface ContentSettingsFormProps {
  form: UseFormReturn<ContentSettingsValues>;
  onSaved: () => void;
  standards?: ContentStandards;
  blockedKeywords: string[];
  isBlockedKeywordsOpen: boolean;
  onShowBlockedKeywords: () => void;
  onBlockedKeywordsOpenChange: (open: boolean) => void;
  onSaveBlockedKeywords: (keywords: string[]) => Promise<unknown>;
  isSavingBlockedKeywords: boolean;
}

export const ContentSettingsForm = ({
  form,
  onSaved,
  standards,
  blockedKeywords,
  isBlockedKeywordsOpen,
  onShowBlockedKeywords,
  onBlockedKeywordsOpenChange,
  onSaveBlockedKeywords,
  isSavingBlockedKeywords,
}: ContentSettingsFormProps) => {
  return (
    <form
      id={generalSettingsFormIds.content}
      onSubmit={form.handleSubmit(onSaved)}
    >
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[340px_minmax(0,1fr)]">
        <ContentSideColumn standards={standards} />

        <div className="space-y-4">
          <RoomPolicySection control={form.control} />

          <BundlePolicySection control={form.control} />

          <MediaSpecsSection control={form.control} />

          <ContentGovernanceSection
            control={form.control}
            blockedKeywords={blockedKeywords}
            isBlockedKeywordsOpen={isBlockedKeywordsOpen}
            onShowBlockedKeywords={onShowBlockedKeywords}
            onBlockedKeywordsOpenChange={onBlockedKeywordsOpenChange}
            onSaveBlockedKeywords={onSaveBlockedKeywords}
            isSavingBlockedKeywords={isSavingBlockedKeywords}
          />
        </div>
      </div>
    </form>
  );
};
