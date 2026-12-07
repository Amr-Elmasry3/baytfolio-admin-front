import { verificationStatus } from "../data/verification.data";
import { VerificationHistoryCard } from "../atoms/verification-history-card";
import { VerificationStatusCard } from "../atoms/verification-status-card";

export const ShowroomVerificationTab = () => {
  return (
    <div className="flex flex-col gap-4">
      <VerificationStatusCard />

      <VerificationHistoryCard status={verificationStatus} />
    </div>
  );
};
