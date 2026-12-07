import { Tabs, TabsContent } from "@/shared/components/ui/tabs";
import { Badge } from "@/shared/components/ui";
import { PagesHeading } from "@/shared/components/common";

import { contractData } from "../data/contract.data";
import { useShowroomProfile } from "../hooks/use-showroom-profile";
import { ShowroomContractTab } from "../components/showroom-contract-tab";
import { ShowroomIdentityTab } from "../components/showroom-identity-tab";
import { ShowroomSaveBar } from "../components/showroom-save-bar";
import { ShowroomTabsBar } from "../components/showroom-tabs-bar";
import { ShowroomVerificationTab } from "../components/showroom-verification-tab";

export const ShowroomProfilePage = () => {
  const {
    activeTab,
    identityForm,
    onTabChange,
    onCancelChanges,
    onIdentitySubmit,
  } = useShowroomProfile();

  return (
    <>
      <PagesHeading
        title="ملف المعرض"
        description="إدارة هوية معرضك وبياناته الأساسية التي تظهر للعملاء على BaytFolio."
      >
        {activeTab === "contract" && (
          <Badge className="gap-2 bg-background px-3 py-1.5 text-xs font-semibold text-text-secondary">
            <span className="size-2 rounded-full bg-success" />
            {contractData.statusLabel} • رقم العقد: {contractData.number}
          </Badge>
        )}
      </PagesHeading>

      <Tabs value={activeTab} onValueChange={onTabChange}>
        <ShowroomTabsBar activeTab={activeTab} />

        <TabsContent value="identity" className="mt-4">
          <ShowroomIdentityTab
            form={identityForm}
            onSubmit={onIdentitySubmit}
          />
        </TabsContent>

        <TabsContent value="contract" className="mt-4">
          <ShowroomContractTab />
        </TabsContent>

        <TabsContent value="verification" className="mt-4">
          <ShowroomVerificationTab />
        </TabsContent>
      </Tabs>

      {activeTab === "identity" && (
        <ShowroomSaveBar onCancel={onCancelChanges} />
      )}
    </>
  );
};
