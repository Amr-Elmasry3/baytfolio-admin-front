import { Tabs, TabsContent } from "@/shared/components/ui/tabs";
import { Badge } from "@/shared/components/ui";
import { BtnV2, PagesHeading } from "@/shared/components/common";

import { useShowroomProfile } from "../hooks/use-showroom-profile";
import { ShowroomContract } from "../components/showroom-contract/showroom-contract";
import { ShowroomIdentity } from "../components/showroom-identity/showroom-identity";
import { ShowroomSaveBar } from "../components/showroom-save-bar";
import { ShowroomTabsBar } from "../components/showroom-tabs-bar";
import { ShowroomVerification } from "../components/showroom-verification/showroom-verification";

const QueryState = ({
  label,
  isPending,
  isError,
  onRetry,
}: {
  label: string;
  isPending: boolean;
  isError: boolean;
  onRetry: () => void;
}) =>
  isPending ? (
    <p className="rounded-xl bg-card p-6 text-center text-sm text-text-secondary">
      جاري تحميل {label}...
    </p>
  ) : isError ? (
    <div className="rounded-xl bg-card p-6 text-center">
      <p className="text-sm text-text-secondary">تعذر تحميل {label} حاليًا</p>
      <BtnV2 className="mt-3" onClick={onRetry}>
        إعادة المحاولة
      </BtnV2>
    </div>
  ) : null;

export const ShowroomProfilePage = () => {
  const profile = useShowroomProfile();
  const {
    activeTab,
    identityForm,
    profileQuery,
    contractQuery,
    verificationQuery,
  } = profile;
  const contract = contractQuery.data;

  return (
    <div>
      <PagesHeading
        title="ملف المعرض"
        description="إدارة هوية معرضك وبياناته الأساسية التي تظهر للعملاء على BaytFolio."
      >
        {activeTab === "contract" && contract && (
          <Badge className="gap-2 bg-background px-3 py-1.5 text-xs font-semibold text-text-secondary">
            <span className="size-2 rounded-full bg-success" />
            {contract.statusLabel} • رقم العقد: {contract.number}
          </Badge>
        )}
      </PagesHeading>

      <Tabs value={activeTab} onValueChange={profile.onTabChange}>
        <ShowroomTabsBar activeTab={activeTab} />

        <TabsContent value="identity" className="mt-4">
          <QueryState
            label="ملف المعرض"
            isPending={profileQuery.isPending}
            isError={profileQuery.isError}
            onRetry={() => void profileQuery.refetch()}
          />
          {profileQuery.data && (
            <ShowroomIdentity
              form={identityForm}
              onSubmit={profile.onIdentitySubmit}
              activityLabel={profileQuery.data.activityLabel}
              logo={profileQuery.data.logo}
              coverImage={profileQuery.data.coverImage}
            />
          )}
        </TabsContent>

        <TabsContent value="contract" className="mt-4">
          <QueryState
            label="العقد"
            isPending={contractQuery.isPending}
            isError={contractQuery.isError}
            onRetry={() => void contractQuery.refetch()}
          />
          {contract && <ShowroomContract contract={contract} />}
        </TabsContent>

        <TabsContent value="verification" className="mt-4">
          <QueryState
            label="التوثيق"
            isPending={verificationQuery.isPending}
            isError={verificationQuery.isError}
            onRetry={() => void verificationQuery.refetch()}
          />
          {verificationQuery.data && (
            <ShowroomVerification
              verification={verificationQuery.data}
              isApplying={profile.isApplyingVerification}
              onApply={profile.onApplyVerification}
            />
          )}
        </TabsContent>
      </Tabs>

      {activeTab === "identity" && profileQuery.data && (
        <ShowroomSaveBar
          onCancel={profile.onCancelChanges}
          isDirty={profile.isDirty}
          isSaving={profile.isSaving}
        />
      )}
    </div>
  );
};
