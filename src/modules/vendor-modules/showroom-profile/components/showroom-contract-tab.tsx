import { ContractDetailsCard } from "../atoms/contract-details-card";
import { ContractUsageCard } from "../atoms/contract-usage-card";

export const ShowroomContractTab = () => {
  return (
    <div className="flex flex-col gap-4">
      <ContractDetailsCard />

      <ContractUsageCard />
    </div>
  );
};
