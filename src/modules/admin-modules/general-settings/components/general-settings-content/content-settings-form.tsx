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
  blockedKeywordsCount: number;
  onShowBlockedKeywords: () => void;
}

export const ContentSettingsForm = ({
  form,
  onSaved,
  standards,
  blockedKeywordsCount,
  onShowBlockedKeywords,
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
            blockedKeywordsCount={blockedKeywordsCount}
            onShowBlockedKeywords={onShowBlockedKeywords}
          />
        </div>
      </div>
    </form>
  );
};
