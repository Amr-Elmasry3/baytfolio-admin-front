import { VerificationHistoryCard } from "./verification-history-card";
import { VerificationStatusCard } from "./verification-status-card";

import type { ShowroomVerification as Verification } from "../../types/showroom-profile.types";

interface ShowroomVerificationProps {
  verification: Verification;
  isApplying: boolean;
  onApply: (month: number) => void;
}

export const ShowroomVerification = ({
  verification,
  isApplying,
  onApply,
}: ShowroomVerificationProps) => {
  return (
    <div className="flex flex-col gap-4">
      <VerificationStatusCard
        verification={verification}
        isApplying={isApplying}
        onApply={onApply}
      />

      <VerificationHistoryCard history={verification.history} />
    </div>
  );
};
