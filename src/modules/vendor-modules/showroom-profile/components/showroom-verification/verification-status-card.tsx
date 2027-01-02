import { UnderReviewStatus } from "./under-review-status";
import { UnverifiedStatus } from "./unverified-status";
import { VerifiedStatus } from "./verified-status";

import type { ShowroomVerification } from "../../types/showroom-profile.types";

interface VerificationStatusCardProps {
  verification: ShowroomVerification;
  isApplying: boolean;
  onApply: (month: number) => void;
}

export const VerificationStatusCard = ({
  verification,
  isApplying,
  onApply,
}: VerificationStatusCardProps) => {
  if (verification.status === "under-review") {
    return <UnderReviewStatus verification={verification} />;
  }

  if (verification.status === "verified") {
    return <VerifiedStatus verification={verification} />;
  }

  return (
    <UnverifiedStatus
      verification={verification}
      isApplying={isApplying}
      onApply={onApply}
    />
  );
};
