import { ContractDetailsCard } from "./contract-details-card";
import { ContractUsageCard } from "./contract-usage-card";

import type { ShowroomContract as Contract } from "../../types/showroom-profile.types";

interface ShowroomContractProps {
  contract: Contract;
}

export const ShowroomContract = ({ contract }: ShowroomContractProps) => {
  return (
    <div className="flex flex-col gap-4">
      <ContractDetailsCard contract={contract} />

      <ContractUsageCard usage={contract.usage} />
    </div>
  );
};
